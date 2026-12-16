import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { IJob } from '../../../database/services/jobs/jobs.service';

@Component({
  selector: 'improve-job-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ItemComponent {
  @Input()
  public item?: IJob;
}
