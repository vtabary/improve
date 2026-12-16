import { Component, Input, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'improve-feather-icon',
  templateUrl: './feather-icon.component.html',
  styleUrls: ['./feather-icon.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class FeatherIconComponent {
  @Input()
  public icon?: string;
}
