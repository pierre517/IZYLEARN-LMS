import { Pipe, PipeTransform, Renderer2, inject } from '@angular/core'

@Pipe({
    name: 'accountIcon',
    standalone: true,
})
export class AccountIconPipe implements PipeTransform {
  private renderer = inject(Renderer2)

  transform(value: number | undefined, ...args: unknown[]): string {
    return value ? String.fromCharCode(value) : '';
  }
}
