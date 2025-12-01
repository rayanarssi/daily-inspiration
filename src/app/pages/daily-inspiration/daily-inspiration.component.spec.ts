import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DailyInspirationComponent } from './daily-inspiration.component';

describe('DailyInspirationComponent', () => {
  let component: DailyInspirationComponent;
  let fixture: ComponentFixture<DailyInspirationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DailyInspirationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DailyInspirationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
