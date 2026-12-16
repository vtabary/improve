import { TestBed } from '@angular/core/testing';

import { CurrentClassService } from './current-class.service';

describe('CurrentClassService', () => {
  let service: CurrentClassService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CurrentClassService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
