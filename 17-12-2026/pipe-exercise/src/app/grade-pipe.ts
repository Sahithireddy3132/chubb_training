import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'grade',
})
export class GradePipe implements PipeTransform {
  transform(value: number): string {

  if (value < 0 || value > 100) {
    return 'Invalid Score';
  }

  if (value >= 90) {
    return 'Excellent';
  } else if (value >= 75) {
    return 'Very Good';
  } else if (value >= 60) {
    return 'Good';
  } else if (value >= 40) {
    return 'Average';
  } else {
    return 'Poor';
  }
}
}
