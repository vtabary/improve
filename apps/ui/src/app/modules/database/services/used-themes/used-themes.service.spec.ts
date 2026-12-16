import { TestBed } from '@angular/core/testing';

import { UsedThemesService } from './used-themes.service';

describe('UsedThemesService', () => {
  let service: UsedThemesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UsedThemesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
