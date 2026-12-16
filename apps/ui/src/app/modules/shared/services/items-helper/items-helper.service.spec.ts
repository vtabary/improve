import { TestBed } from '@angular/core/testing';

import {
  ITEMS_SERVICE,
  IItemsService,
  IUsedService,
  ItemsHelperService,
  USED_SERVICE,
} from './items-helper.service';

describe('ItemsHelperService', () => {
  const items = ['a', 'b', 'c'];
  const itemsService: IItemsService<string> = {
    list: () => items,
    get: (index) => items[index],
  };
  let usedService: IUsedService;
  let service: ItemsHelperService<string>;

  beforeEach(() => {
    usedService = {
      add: jest.fn(),
      list: jest.fn().mockReturnValue([1]),
    };

    TestBed.configureTestingModule({
      providers: [
        ItemsHelperService,
        { provide: ITEMS_SERVICE, useValue: itemsService },
        { provide: USED_SERVICE, useValue: usedService },
      ],
    });
    service = TestBed.inject(ItemsHelperService<string>);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should only pick items that are not used yet', () => {
    for (let i = 0; i < 20; i++) {
      const { item, index } = service.random('default');
      expect(index).not.toBe(1);
      expect(item).toBe(items[index]);
    }
    expect(usedService.list).toHaveBeenCalledWith('default');
  });

  it('should tell whether an item is used', () => {
    expect(service.isUsed('default', 1)).toBe(true);
    expect(service.isUsed('default', 0)).toBe(false);
  });

  it('should store the used item', () => {
    service.setAsUsed('default', 2);
    expect(usedService.add).toHaveBeenCalledWith('default', 2);
  });

  it('should not pick an item again once it is used', () => {
    service.setAsUsed('default', 2);

    expect(service.isUsed('default', 2)).toBe(true);
    for (let i = 0; i < 20; i++) {
      expect(service.random('default').index).toBe(0);
    }
  });

  it('should not pick anything once every item is used', () => {
    service.setAsUsed('default', 0);
    service.setAsUsed('default', 2);

    const { item, index } = service.random('default');
    expect(index).toBeUndefined();
    expect(item).toBeUndefined();
  });

  it('should ignore an index that is not available', () => {
    service.setAsUsed('default', 1);
    service.setAsUsed('default', undefined as unknown as number);

    expect(usedService.add).not.toHaveBeenCalled();
    expect(service.isUsed('default', 0)).toBe(false);
    expect(service.isUsed('default', 2)).toBe(false);
  });

  it('should work without a used service', () => {
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
      providers: [
        ItemsHelperService,
        { provide: ITEMS_SERVICE, useValue: itemsService },
      ],
    });
    const helper = TestBed.inject(ItemsHelperService<string>);

    expect(helper.isUsed('default', 1)).toBe(false);
    expect(() => helper.setAsUsed('default', 1)).not.toThrow();
  });
});
