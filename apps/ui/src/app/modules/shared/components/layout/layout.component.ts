import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'improve-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class LayoutComponent {}
