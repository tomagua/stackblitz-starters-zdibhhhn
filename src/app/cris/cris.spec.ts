import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cris } from './cris';

describe('Cris', () => {
  let component: Cris;
  let fixture: ComponentFixture<Cris>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cris]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cris);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
