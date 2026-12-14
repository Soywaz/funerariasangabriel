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
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest } from 'rxjs';
import { ObituaryCardComponent } from '../../components/obituary-card/obituary-card.component';
import { SgIconComponent } from '../../components/sg-icon/sg-icon.component';
import { SupportBandComponent } from '../../components/support-band/support-band.component';
import { Obituary } from '../../models/obituary.model';
import { ObituaryService } from '../../services/obituary.service';
import { ShareService } from '../../services/share.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-obituary-detail-page',
  imports: [
    RouterLink,
    SgIconComponent,
    ObituaryCardComponent,
    SupportBandComponent,
  ],
  styles: [':host { display: contents; }'],
  templateUrl: './obituary-detail-page.component.html',
})
export class ObituaryDetailPageComponent implements OnInit {
  readonly obituaryService = inject(ObituaryService);
  readonly shareService = inject(ShareService);
  private readonly toastService = inject(ToastService);
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly destroyRef = inject(DestroyRef);

  readonly obituary = signal<Obituary | null>(null);

  readonly author = signal('');
  readonly relation = signal('Amigo(a)');
  readonly city = signal('');
  readonly message = signal('');
  readonly includeCandle = signal(true);
  readonly formError = signal('');

  readonly authorInputRef = viewChild<ElementRef<HTMLInputElement>>('authorInputRef');
  readonly messageInputRef = viewChild<ElementRef<HTMLTextAreaElement>>('messageInputRef');

  readonly isLit = computed(() => {
    const obit = this.obituary();
    return obit ? this.obituaryService.isCandleLit(obit.id) : false;
  });

  readonly candleCount = computed(() => {
    const obit = this.obituary();
    return obit ? this.obituaryService.getCandleCount(obit) : 0;
  });

  readonly condolences = computed(() => {
    const obit = this.obituary();
    return obit ? this.obituaryService.getCondolences(obit) : [];
  });

  readonly relatedObituaries = computed(() => {
    const obit = this.obituary();
    return obit ? this.obituaryService.getRelated(obit, 3) : [];
  });

  readonly whatsappSupportUrl = computed(() => {
    const obit = this.obituary();
    if (!obit) return 'https://wa.me/573015146102';
    const waText =
      'Hola Funeraria San Gabriel, deseo información de sala o arreglos florales para el homenaje de ' +
      obit.nombre +
      ' (' +
      obit.sede +
      ').';
    return 'https://wa.me/573015146102?text=' + encodeURIComponent(waText);
  });

  private lastNotifiedMissingId: string | null = null;

  ngOnInit(): void {
    this.meta.updateTag({
      name: 'description',
      content:
        'Información de velación, exequias, destino final, libro de condolencias y compartir obituario en Funeraria San Gabriel.',
    });

    combineLatest([this.route.paramMap, this.route.queryParamMap])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([paramMap, queryParamMap]) => {
        const id = paramMap.get('id') || queryParamMap.get('id') || '';
        const resolved = this.obituaryService.findById(id);
        this.obituary.set(resolved.obituary);

        if (resolved.obituary) {
          this.title.setTitle(
            resolved.obituary.nombre + ' | Obituario Funeraria San Gabriel'
          );
        }

        if (resolved.notFoundRequested && this.lastNotifiedMissingId !== id) {
          this.lastNotifiedMissingId = id;
          this.toastService.show(
            'Mostrando homenaje destacado de Funeraria San Gabriel'
          );
        }

        this.resetForm();
      });
  }

  scrollTo(ev: Event, elementId: string): void {
    ev.preventDefault();
    const target = document.getElementById(elementId);
    if (target) {
      target.scrollIntoView({ block: 'start' });
    }
  }

  onToggleCandle(): void {
    const obit = this.obituary();
    if (!obit) return;
    const res = this.obituaryService.toggleCandle(obit);
    this.toastService.show(
      res.lit
        ? 'Has encendido una vela en memoria de ' + obit.nombre
        : 'Vela virtual retirada'
    );
  }

  onPrint(): void {
    window.print();
  }

  onAuthorInput(ev: Event): void {
    this.author.set((ev.target as HTMLInputElement).value);
  }

  onRelationChange(ev: Event): void {
    this.relation.set((ev.target as HTMLSelectElement).value);
  }

  onCityInput(ev: Event): void {
    this.city.set((ev.target as HTMLInputElement).value);
  }

  onMessageInput(ev: Event): void {
    this.message.set((ev.target as HTMLTextAreaElement).value);
    if (this.formError()) {
      this.formError.set('');
    }
  }

  onIncludeCandleChange(ev: Event): void {
    this.includeCandle.set((ev.target as HTMLInputElement).checked);
  }

  applyPhrase(phrase: string): void {
    this.message.set(phrase);
    this.formError.set('');
    this.messageInputRef()?.nativeElement.focus();
  }

  onSubmitCondolence(ev: Event): void {
    ev.preventDefault();
    const obit = this.obituary();
    if (!obit) return;

    const autor = this.author().trim();
    const relacion = this.relation();
    const ciudad = this.city().trim();
    const mensaje = this.message().trim();
    const conVela = this.includeCandle();

    if (!autor) {
      this.formError.set('Por favor escribe tu nombre.');
      this.authorInputRef()?.nativeElement.focus();
      return;
    }

    if (mensaje.length < 6) {
      this.formError.set(
        'Por favor escribe un mensaje de condolencia de al menos 6 caracteres.'
      );
      this.messageInputRef()?.nativeElement.focus();
      return;
    }

    this.formError.set('');
    this.obituaryService.addCondolence(obit.id, {
      autor,
      relacion,
      ciudad,
      mensaje,
      conVela,
    });

    this.resetForm();
    this.toastService.show('Tu mensaje de condolencia ha sido publicado');
  }

  private resetForm(): void {
    this.author.set('');
    this.relation.set('Amigo(a)');
    this.city.set('');
    this.message.set('');
    this.includeCandle.set(true);
    this.formError.set('');
  }
}
