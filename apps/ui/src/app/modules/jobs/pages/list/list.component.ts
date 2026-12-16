import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import {
  IJob,
  JobsService,
} from '../../../database/services/jobs/jobs.service';

@Component({
  selector: 'improve-themes-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ListComponent implements OnInit {
  private jobs = inject(JobsService);

  /**
   * @internal
   */
  public list: IJob[] = [];

  /**
   * @internal
   */
  public ngOnInit(): void {
    this.list = this.jobs.list();
  }
}
