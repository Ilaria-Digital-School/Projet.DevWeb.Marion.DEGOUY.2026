import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrestationInfo } from './prestation-info';

describe('PrestationInfo', () => {
  let component: PrestationInfo;
  let fixture: ComponentFixture<PrestationInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrestationInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrestationInfo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
