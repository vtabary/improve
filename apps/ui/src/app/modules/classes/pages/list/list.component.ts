import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { Observable } from 'rxjs';
import {
  CurrentClassService,
  ClassesService,
} from '../../../database/public-api';

@Component({
  selector: 'improve-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ListComponent {
  private currentClass = inject(CurrentClassService);

  /**
   * @internal
   */
  public currentClass$: Observable<string>;
  /**
   * @internal
   */
  public classList: string[] = [];

  constructor() {
    const classes = inject(ClassesService);
    const currentClass = this.currentClass;

    this.currentClass$ = currentClass.change;
    this.classList = classes.list();
  }

  /**
   * @internal
   */
  public onSelectCurrent(item: string): void {
    this.currentClass.set(item);
  }
}
