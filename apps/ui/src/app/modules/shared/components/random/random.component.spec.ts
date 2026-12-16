import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SharedModule } from '../../shared.module';
import { ITEMS_SERVICE } from '../../services/items-helper/items-helper.service';
import { RandomComponent } from './random.component';

@Component({
  imports: [SharedModule],
  template: `
    <improve-random>
      <ng-template #item let-item>Item {{ item }}</ng-template>
    </improve-random>
  `,
})
class HostComponent {}

describe('RandomComponent', () => {
  let fixture: ComponentFixture<HostComponent>;

  const setup = (items: string[]) => {
    TestBed.configureTestingModule({
      imports: [HostComponent],
      providers: [
        provideRouter([]),
        {
          provide: ITEMS_SERVICE,
          useValue: { list: () => items, get: (i: number) => items[i] },
        },
      ],
    });
    fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
  };

  it('should create', () => {
    setup(['a']);
    const random = fixture.debugElement.children[0].componentInstance;
    expect(random).toBeInstanceOf(RandomComponent);
  });

  it('should display a random item', () => {
    setup(['a']);
    expect(fixture.nativeElement.textContent).toContain('Item a');
    expect(fixture.nativeElement.textContent).toContain('Nouveau');
  });

  it('should not display the same item twice', () => {
    setup(['a']);
    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    button.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).not.toContain('Item a');
    expect(fixture.nativeElement.textContent).toContain(
      'Aucun élément disponible'
    );
  });

  it('should display a message when there is no item', () => {
    setup([]);
    expect(fixture.nativeElement.textContent).toContain(
      'Aucun élément disponible'
    );
    expect(fixture.nativeElement.textContent).not.toContain('Nouveau');
  });
});
