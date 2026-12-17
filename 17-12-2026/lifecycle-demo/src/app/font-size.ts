import { Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appFontSize]',
  standalone: true,
  host: {
    '(mouseenter)': 'ishover.set(true)',
    '(mouseleave)': 'ishover.set(false)',
    '[style.fontSize]': 'ishover() ? appFontSize() : null'
  }
})
export class FontSize {
  appFontSize = input('16px');
  ishover = signal(false);
}
