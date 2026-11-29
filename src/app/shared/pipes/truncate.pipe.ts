import { Pipe, PipeTransform } from '@angular/core';

/**
 * TruncatePipe — truncates long text to a maximum length with an ellipsis.
 *
 * Default max length is 50 characters.
 * Used in admin tables to keep rows readable.
 */
@Pipe({
  name: 'truncate',
  standalone: true,
})
export class TruncatePipe implements PipeTransform {

  transform(value: string, maxLength: number = 50): string {
    if (!value) return '';
    if (value.length <= maxLength) return value;
    return value.slice(0, maxLength) + '…';
  }
}
