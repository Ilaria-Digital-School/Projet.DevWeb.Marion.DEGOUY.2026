import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestationCard } from './prestation-card';

describe('PrestationCard', () => {
  let component: PrestationCard;
  let fixture: ComponentFixture<PrestationCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestationCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestationCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
