import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChild,
  TemplateRef,
  inject,
} from '@angular/core';
import { CurrentClassService } from '../../../database/public-api';
import { ItemsHelperService } from '../../services/items-helper/items-helper.service';

@Component({
  selector: 'improve-random',
  templateUrl: './random.component.html',
  styleUrls: ['./random.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [ItemsHelperService],
  standalone: false,
})
export class RandomComponent<T> {
  private itemsHelper = inject<ItemsHelperService<T>>(ItemsHelperService);
  private currentClass = inject(CurrentClassService);
  private cdr = inject(ChangeDetectorRef);

  @ContentChild('item', { read: TemplateRef })
  public itemComponent?: TemplateRef<any>;

  /**
   * @internal
   */
  public item?: T;

  constructor() {
    this.item = this.getRandom();
  }

  public onNewItem() {
    this.item = this.getRandom();
    this.cdr.detectChanges();
  }

  private getRandom(): T {
    const result = this.itemsHelper.random(this.currentClass.get());
    this.itemsHelper.setAsUsed(this.currentClass.get(), result.index);

    return result.item;
  }
}
