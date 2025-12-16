import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Menucard } from './menucard';

describe('Menucard', () => {
  let component: Menucard;
  let fixture: ComponentFixture<Menucard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Menucard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Menucard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
