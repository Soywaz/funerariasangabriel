import { Component } from '@angular/core';

@Component({
  selector: 'app-svg-sprite',
  styles: [':host { display: contents; }'],
  template: `
    <svg class="sg-svg-sprite" aria-hidden="true" focusable="false">
      <symbol id="sg-i-clock" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 10.4 3.7 2.2-1 1.7-4.7-2.8V7h2z"/></symbol>
      <symbol id="sg-i-map-marker" viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5z"/></symbol>
      <symbol id="sg-i-phone" viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01z"/></symbol>
      <symbol id="sg-i-phone-volume" viewBox="0 0 24 24"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24 11.4 11.4 0 0 0 3.58.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.58 1 1 0 0 1-.25 1.01zM14 3v2a7 7 0 0 1 7 7h2a9 9 0 0 0-9-9zm0 4v2a3 3 0 0 1 3 3h2a5 5 0 0 0-5-5z"/></symbol>
      <symbol id="sg-i-whatsapp" viewBox="0 0 24 24"><path d="M12.04 2a9.94 9.94 0 0 0-8.49 15.13L2 22l5-1.31A9.95 9.95 0 1 0 12.04 2zm5.8 14.12c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12a17.4 17.4 0 0 1-1.72-.64c-3.03-1.31-5-4.37-5.15-4.57s-1.23-1.64-1.23-3.12.78-2.21 1.06-2.51a1.1 1.1 0 0 1 .81-.38h.58c.19 0 .44-.07.69.53s.87 2.13.95 2.28.13.34.03.54a2.1 2.1 0 0 1-.3.49c-.15.18-.32.4-.45.54s-.31.3-.13.6a8.9 8.9 0 0 0 1.63 2.03 8.1 8.1 0 0 0 2.36 1.46c.3.15.47.12.64-.08s.74-.86.94-1.16.4-.25.67-.15 1.74.82 2.04.97.5.22.57.34a2.5 2.5 0 0 1-.17 1.38z"/></symbol>
      <symbol id="sg-i-facebook" viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14A22 22 0 0 0 14.64 2C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z"/></symbol>
      <symbol id="sg-i-instagram" viewBox="0 0 24 24"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 1 1-5 5 5 5 0 0 1 5-5m0 2a3 3 0 1 0 3 3 3 3 0 0 0-3-3z"/></symbol>
      <symbol id="sg-i-x-twitter" viewBox="0 0 24 24"><path d="M18.24 2.25h3.3l-7.22 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/></symbol>
      <symbol id="sg-i-bars" viewBox="0 0 24 24"><path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z"/></symbol>
      <symbol id="sg-i-times" viewBox="0 0 24 24"><path d="M18.3 5.71 12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.3 19.71 2.89 18.3 9.18 12 2.89 5.71 4.3 4.3 10.59 10.6 16.89 4.3z"/></symbol>
      <symbol id="sg-i-dove" viewBox="0 0 24 24"><path d="M21 5c-1.5 0-2.9.6-3.9 1.6l-1.5 1.5C13.7 6.3 11 5.2 8.2 5.4c1.3 1.4 2 3.2 2 5.1 0 .4-.1.8-.2 1.2L4.2 8.6C3.5 8.2 2.6 8.7 2.7 9.5c.3 2.4 1.8 4.4 4 5.3l-2.4 2.9c-.4.5 0 1.3.7 1.3h4.5l1.5 2c.4.5 1.2.4 1.4-.2l1.2-3.3c3-.4 5.4-2.8 5.9-5.8l.5-3.2c.2-1.1 1-2 2-2.3.5-.1.5-.8 0-1A3.6 3.6 0 0 0 21 5z"/></symbol>
      <symbol id="sg-i-search" viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27A6.5 6.5 0 1 0 14 15.5l.27.28v.79l5 4.99L20.49 19zm-6 0a4.5 4.5 0 1 1 4.5-4.5 4.5 4.5 0 0 1-4.5 4.5z"/></symbol>
      <symbol id="sg-i-map-marked" viewBox="0 0 24 24"><path d="M12 2a5 5 0 0 0-5 5c0 3.7 5 9 5 9s5-5.3 5-9a5 5 0 0 0-5-5zm0 7a2 2 0 1 1 2-2 2 2 0 0 1-2 2zm7.5 4-3.7 1.2-.8 1.1 3.5-1.1V20l-4.5 1.5-6-2-4.5 1.5v-5.7l2.5-.8-.8-1.2L2 14.3V22l6-2 6 2 6-2v-7z"/></symbol>
      <symbol id="sg-i-building" viewBox="0 0 24 24"><path d="M4 22h16v-2h-1V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16H4zm4-15h2v2H8zm0 4h2v2H8zm0 4h2v2H8zm6-8h2v2h-2zm0 4h2v2h-2zm0 4h2v2h-2zm-3 5v-3h2v3z"/></symbol>
      <symbol id="sg-i-filter" viewBox="0 0 24 24"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z"/></symbol>
      <symbol id="sg-i-undo" viewBox="0 0 24 24"><path d="M12.5 8c-2.65 0-5.05 1-6.9 2.6L2 7v9h9l-3.62-3.62A7 7 0 0 1 19.5 16l2.37-.78A9.5 9.5 0 0 0 12.5 8z"/></symbol>
      <symbol id="sg-i-envelope" viewBox="0 0 24 24"><path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm0 3.2V18h16V7.2l-8 5zM12 10l8-5H4z"/></symbol>
      <symbol id="sg-i-link" viewBox="0 0 24 24"><path d="M10.59 13.41a1.99 1.99 0 0 1 0-2.82l3.18-3.18a3 3 0 1 1 4.24 4.24l-1.77 1.77-1.41-1.41 1.77-1.77a1 1 0 1 0-1.42-1.42l-3.17 3.18a1 1 0 0 0 0 1.41 1 1 0 0 1-1.42 1.41zm2.82-2.82a1.99 1.99 0 0 1 0 2.82l-3.18 3.18a3 3 0 1 1-4.24-4.24l1.77-1.77 1.41 1.41-1.77 1.77a1 1 0 1 0 1.42 1.42l3.17-3.18a1 1 0 0 0 0-1.41 1 1 0 0 1 1.42-1.41z"/></symbol>
      <symbol id="sg-i-chapel" viewBox="0 0 24 24"><path d="M12 2 6 7v4H4v11h6v-5a2 2 0 0 1 4 0v5h6V11h-2V7zm-1 5h2v3h-2z"/></symbol>
      <symbol id="sg-i-calendar" viewBox="0 0 24 24"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zm12 18H5V10h14z"/></symbol>
      <symbol id="sg-i-comment" viewBox="0 0 24 24"><path d="M4 3h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7l-5 4V5a2 2 0 0 1 2-2zm4 8a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 8 11zm4 0a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 12 11zm4 0a1.25 1.25 0 1 0 1.25 1.25A1.25 1.25 0 0 0 16 11z"/></symbol>
      <symbol id="sg-i-fire" viewBox="0 0 24 24"><path d="M13.5 2s.5 3-1.5 5c-1.5 1.5-3 2-3 5a4 4 0 0 0 8 0c0-2-1-3.5-1-3.5s2.5 1.5 2.5 5A6.5 6.5 0 0 1 12 20a6.5 6.5 0 0 1-6.5-6.5C5.5 9 9.5 6 13.5 2z"/></symbol>
      <symbol id="sg-i-book-open" viewBox="0 0 24 24"><path d="M12 5.5A8 8 0 0 0 4 4v14a8 8 0 0 1 8 1.5A8 8 0 0 1 20 18V4a8 8 0 0 0-8 1.5zm1 12.2V6.9a6.5 6.5 0 0 1 5-1.1v10.8a6.5 6.5 0 0 0-5 1.1z"/></symbol>
      <symbol id="sg-i-share" viewBox="0 0 24 24"><path d="M18 16a3 3 0 0 0-2.24 1.02L8.91 13.7a3.2 3.2 0 0 0 0-1.4l6.85-3.32A3 3 0 1 0 15 7a3 3 0 0 0 .04.49L8.19 10.8a3 3 0 1 0 0 4.4l6.85 3.31A3 3 0 1 0 18 16z"/></symbol>
      <symbol id="sg-i-arrow-left" viewBox="0 0 24 24"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z"/></symbol>
      <symbol id="sg-i-feather" viewBox="0 0 24 24"><path d="M20.24 3.76a6 6 0 0 0-8.49 0L5 10.5V19h8.5l6.74-6.76a6 6 0 0 0 0-8.48zM7 17v-5.67l6.17-6.17a4 4 0 0 1 5.66 5.66L12.67 17zm-3 3h16v2H4z"/></symbol>
      <symbol id="sg-i-print" viewBox="0 0 24 24"><path d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3zm-3 11H8v-5h8zm3-7a1 1 0 1 1 1-1 1 1 0 0 1-1 1zM18 3H6v4h12z"/></symbol>
      <symbol id="sg-i-share-square" viewBox="0 0 24 24"><path d="M14 3v2h3.59l-7.3 7.29 1.42 1.42L19 6.41V10h2V3zm4 16H5V6h6V4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6h-2z"/></symbol>
      <symbol id="sg-i-paper-plane" viewBox="0 0 24 24"><path d="M2.01 21 23 12 2.01 3 2 10l15 2-15 2z"/></symbol>
      <symbol id="sg-i-church" viewBox="0 0 24 24"><path d="M18 12.22V9l-5-2.5V5h2V3h-2V1h-2v2H9v2h2v1.5L6 9v3.22L2 14v8h8v-3a2 2 0 0 1 4 0v3h8v-8zm-6 1.28a1.5 1.5 0 1 1 1.5-1.5 1.5 1.5 0 0 1-1.5 1.5z"/></symbol>
      <symbol id="sg-i-monument" viewBox="0 0 24 24"><path d="M12 2 9 6v10h6V6zm-5 15h10v2H7zm-2 3h14v2H5z"/></symbol>
      <symbol id="sg-i-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8"/></symbol>
      <symbol id="sg-i-check-circle" viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-2 15-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9z"/></symbol>
    </svg>
  `,
})
export class SvgSpriteComponent {}
