import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReuseableTable } from './reuseable.table';

describe('ReuseableTable', () => {
  let component: ReuseableTable;
  let fixture: ComponentFixture<ReuseableTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReuseableTable],
    }).compileComponents();

    fixture = TestBed.createComponent(ReuseableTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
