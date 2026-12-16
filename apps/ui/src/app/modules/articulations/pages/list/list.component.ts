import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import {
  ArticulationsService,
  CurrentClassService,
  IArticulation,
  UsedArticulationsService,
} from '../../../database/public-api';

@Component({
  selector: 'improve-articulations-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ListComponent implements OnInit {
  private articulations = inject(ArticulationsService);
  private usedArticulations = inject(UsedArticulationsService);
  private currentClass = inject(CurrentClassService);

  /**
   * @internal
   */
  public list: IArticulation[] = [];
  /**
   * @internal
   */
  public used: number[] = [];

  public ngOnInit(): void {
    this.list = this.articulations.list();
    this.used = this.usedArticulations.list(this.currentClass.get());
  }
}
