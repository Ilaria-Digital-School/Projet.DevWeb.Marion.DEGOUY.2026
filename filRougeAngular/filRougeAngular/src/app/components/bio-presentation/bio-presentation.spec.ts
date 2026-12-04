import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BioPresentation } from './bio-presentation';

describe('BioPresentation', () => {
  let component: BioPresentation;
  let fixture: ComponentFixture<BioPresentation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BioPresentation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BioPresentation);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
