import { Pipe, PipeTransform, Renderer2 } from '@angular/core';

@Pipe({
    name: 'accountIcon',
    standalone: true,
})
export class AccountIconPipe implements PipeTransform {
  constructor(private renderer: Renderer2) {}

  transform(value: number | undefined, ...args: unknown[]): string {
    return value ? String.fromCharCode(value) : '';
  }
}
