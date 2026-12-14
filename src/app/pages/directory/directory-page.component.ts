import {
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';
import { ObituaryCardComponent } from '../../components/obituary-card/obituary-card.component';
import { SgIconComponent } from '../../components/sg-icon/sg-icon.component';
import { ShareModalComponent } from '../../components/share-modal/share-modal.component';
import { SupportBandComponent } from '../../components/support-band/support-band.component';
import { Obituary } from '../../models/obituary.model';
import { ObituaryService } from '../../services/obituary.service';

@Component({
  selector: 'app-directory-page',
  imports: [
    SgIconComponent,
    ObituaryCardComponent,
    SupportBandComponent,
    ShareModalComponent,
  ],
  styles: [':host { display: contents; }'],
  templateUrl: './directory-page.component.html',
})
export class DirectoryPageComponent implements OnInit {
  private readonly obituaryService = inject(ObituaryService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  private readonly obituaries = this.obituaryService.getObituaries();
  private readonly regions = this.obituaryService.getRegions();
  private readonly antioquiaSedes = this.obituaryService.getAntioquiaSedes();

  readonly sedeOptions: readonly string[] = [
    'Todas',
    ...this.antioquiaSedes.map((s) => s.nombre),
  ];

  readonly region = signal<string>('Todas');
  readonly sede = signal<string>('Todas');
  readonly status = signal<string>('todos');
  readonly query = signal<string>('');

  readonly activeShareObituary = signal<Obituary | null>(null);
  private shareTriggerEl: HTMLElement | null = null;

  readonly searchInputEl = viewChild<ElementRef<HTMLInputElement>>('searchInputEl');
  readonly sedeChipsEl = viewChild<ElementRef<HTMLDivElement>>('sedeChipsEl');

  readonly regionOptions = computed(() =>
    this.regions.map((reg) => ({
      value: reg,
      label:
        (reg === 'Todas' ? 'Todas las regiones' : reg) +
        ' (' +
        this.getRegionCount(reg) +
        ')',
    }))
  );

  readonly filteredObituaries = computed(() => {
    const activeRegion = this.region();
    const activeSede = this.sede();
    const activeStatus = this.status();
    const normQuery = this.normalizeText(this.query());

    return this.obituaries.filter((item) => {
      if (activeRegion !== 'Todas' && item.region !== activeRegion) {
        return false;
      }

      if (
        activeRegion === 'Antioquia' &&
        activeSede !== 'Todas' &&
        item.sede !== activeSede
      ) {
        return false;
      }

      if (activeStatus !== 'todos' && item.estado !== activeStatus) {
        return false;
      }

      if (normQuery) {
        const haystack = this.normalizeText(
          [
            item.nombre,
            item.ciudad,
            item.region,
            item.sede,
            item.velacion.sala,
            item.velacion.lugar,
            item.exequias.lugar,
          ].join(' ')
        );
        if (haystack.indexOf(normQuery) === -1) {
          return false;
        }
      }

      return true;
    });
  });

  readonly hasActiveFilter = computed(
    () =>
      this.region() !== 'Todas' ||
      this.sede() !== 'Todas' ||
      this.status() !== 'todos' ||
      this.query().trim() !== ''
  );

  ngOnInit(): void {
    this.title.setTitle('Obituario | Funeraria San Gabriel');
    this.meta.updateTag({
      name: 'description',
      content:
        'Consulta los obituarios por región y sede de Funeraria San Gabriel. Conoce horarios de velación, exequias, envía condolencias y comparte homenajes.',
    });

    this.route.queryParamMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const reqRegion = params.get('region');
        if (reqRegion && this.regions.indexOf(reqRegion) !== -1) {
          this.region.set(reqRegion);
        } else {
          this.region.set('Todas');
          this.sede.set('Todas');
        }
      });
  }

  onSearchSubmit(ev: Event): void {
    ev.preventDefault();
  }

  onSearchInput(ev: Event): void {
    const input = ev.target as HTMLInputElement;
    this.query.set(input.value);
  }

  clearSearch(): void {
    this.query.set('');
    this.searchInputEl()?.nativeElement.focus();
  }

  onRegionChange(ev: Event): void {
    const select = ev.target as HTMLSelectElement;
    const nextRegion = select.value;
    this.region.set(nextRegion);
    if (nextRegion !== 'Antioquia') {
      this.sede.set('Todas');
    }
    this.syncRegionToUrl(nextRegion);
  }

  onStatusChange(ev: Event): void {
    const select = ev.target as HTMLSelectElement;
    this.status.set(select.value);
  }

  selectSede(sedeName: string, ev: Event): void {
    this.sede.set(sedeName);
    const btn = ev.currentTarget as HTMLElement | null;
    const container = this.sedeChipsEl()?.nativeElement;
    if (container && btn) {
      this.centerActiveFilterButton(container, btn);
    }
  }

  resetAllFilters(): void {
    this.region.set('Todas');
    this.sede.set('Todas');
    this.status.set('todos');
    this.query.set('');
    this.syncRegionToUrl('Todas');
  }

  openShareModal(payload: { obituary: Obituary; trigger: HTMLElement }): void {
    this.shareTriggerEl =
      payload.trigger || (document.activeElement as HTMLElement | null);
    this.activeShareObituary.set(payload.obituary);
  }

  closeShareModal(): void {
    this.activeShareObituary.set(null);
    if (this.shareTriggerEl && typeof this.shareTriggerEl.focus === 'function') {
      this.shareTriggerEl.focus();
    }
    this.shareTriggerEl = null;
  }

  private getRegionCount(regionName: string): number {
    if (regionName === 'Todas') return this.obituaries.length;
    return this.obituaries.filter((item) => item.region === regionName).length;
  }

  private syncRegionToUrl(nextRegion: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { region: nextRegion === 'Todas' ? null : nextRegion },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  private normalizeText(value: string): string {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  private centerActiveFilterButton(
    container: HTMLElement,
    btn: HTMLElement
  ): void {
    if (container.scrollWidth <= container.clientWidth) return;
    const containerRect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    let targetLeft =
      container.scrollLeft +
      (btnRect.left - containerRect.left) -
      (containerRect.width - btnRect.width) / 2;
    targetLeft = Math.max(
      0,
      Math.min(targetLeft, container.scrollWidth - container.clientWidth)
    );
    if (typeof container.scrollTo === 'function') {
      try {
        container.scrollTo({ left: targetLeft, behavior: 'smooth' });
        return;
      } catch {
        // Fallback below
      }
    }
    container.scrollLeft = targetLeft;
  }
}
