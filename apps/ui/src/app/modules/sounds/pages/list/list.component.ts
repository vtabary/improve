import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { SoundsService, ISound } from '../../../database/public-api';
import { AudioPlayerComponent, IAudio } from '../../../media-player/public-api';

@Component({
  selector: 'improve-themes-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ListComponent implements OnInit {
  private sounds = inject(SoundsService);
  private cdr = inject(ChangeDetectorRef);

  /**
   * @internal
   */
  public list: ISound[] = [];
  /**
   * @internal
   */
  public sources: IAudio[] = [];

  /**
   * @internal
   */
  public ngOnInit(): void {
    this.list = this.sounds.list();
  }

  /**
   * @internal
   */
  public onPlay(item: ISound): void {
    this.sources = [
      {
        url: item.url,
        type: 'audio/mpeg',
      },
    ];

    this.cdr.detectChanges();
  }

  /**
   * @internal
   */
  public onSourceChange(component: AudioPlayerComponent): void {
    component.play();
  }
}
