import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { EmotionsService, IEmotion } from '../../../database/public-api';

@Component({
  selector: 'improve-emotions-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ListComponent implements OnInit {
  private emotions = inject(EmotionsService);

  /**
   * @internal
   */
  public list: IEmotion[] = [];

  public ngOnInit(): void {
    this.list = this.emotions.list();
  }
}
