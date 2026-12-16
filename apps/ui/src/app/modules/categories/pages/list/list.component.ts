import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CategoriesService, ICategory } from '../../../database/public-api';

@Component({
  selector: 'improve-categories-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ListComponent implements OnInit {
  private categories = inject(CategoriesService);

  /**
   * @internal
   */
  public list: ICategory[] = [];

  public ngOnInit(): void {
    this.list = this.categories.list();
  }
}
