import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import {
  ThemesService,
  UsedThemesService,
  CurrentClassService,
  ITheme,
} from '../../../database/public-api';

@Component({
  selector: 'improve-themes-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class ListComponent implements OnInit {
  private themes = inject(ThemesService);
  private usedThemes = inject(UsedThemesService);
  private currentClass = inject(CurrentClassService);

  /**
   * @internal
   */
  public list: ITheme[] = [];
  /**
   * @internal
   */
  public used: number[] = [];

  public ngOnInit(): void {
    this.list = this.themes.list();

    this.used = this.usedThemes.list(this.currentClass.get());
  }
}
