import { TestBed } from '@angular/core/testing';
import { BROWSER_STORAGE } from './storage';

describe('Browser Storage', () => {

  let storage: Storage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    storage = TestBed.inject(BROWSER_STORAGE);
  });

  afterEach(() => {
    storage.removeItem('travlr-test-key');
  });

  it('should provide browser storage', () => {
    expect(storage).toBeTruthy();
  });

  it('should store and retrieve a value', () => {
    storage.setItem('travlr-test-key', 'test-value');

    expect(storage.getItem('travlr-test-key'))
      .toBe('test-value');
  });

  it('should remove a stored value', () => {
    storage.setItem('travlr-test-key', 'test-value');
    storage.removeItem('travlr-test-key');

    expect(storage.getItem('travlr-test-key')).toBeNull();
  });

});