import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroSectionMain } from './hero-section-main';

describe('HeroSectionMain', () => {
  let component: HeroSectionMain;
  let fixture: ComponentFixture<HeroSectionMain>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionMain]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroSectionMain);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
