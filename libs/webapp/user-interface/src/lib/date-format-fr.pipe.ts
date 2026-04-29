import { Pipe, PipeTransform } from '@angular/core'
import * as moment from 'moment'

@Pipe({
    name: 'dateFormatFR',
    standalone: true,
})
export class DateFormatFRPipe implements PipeTransform {
  transform(value: Date | undefined, ...args: unknown[]): string {
    return moment(value).format('L')
  }
}
