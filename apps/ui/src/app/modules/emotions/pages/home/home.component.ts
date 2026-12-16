import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'improve-emotions-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class HomeComponent {}
