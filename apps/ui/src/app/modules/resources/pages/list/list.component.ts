import {
  Component,
  OnInit,
  inject,
  ChangeDetectionStrategy,
} from '@angular/core';

import {
  DatabaseModule,
  IResource,
  ResourcesService,
} from '../../../database/public-api';
import { SharedModule } from '../../../shared/shared.module';

@Component({
  selector: 'improve-resources-list',
  imports: [SharedModule, DatabaseModule],
  templateUrl: './list.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './list.component.scss',
})
export class ListComponent implements OnInit {
  private resources = inject(ResourcesService);

  /**
   * @internal
   */
  public list: IResource[] = [];
  /**
   * @internal
   */
  public used: number[] = [];

  public ngOnInit(): void {
    this.list = this.resources.list();
  }
}
