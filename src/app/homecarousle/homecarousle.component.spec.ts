import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomecarousleComponent } from './homecarousle.component';

describe('HomecarousleComponent', () => {
  let component: HomecarousleComponent;
  let fixture: ComponentFixture<HomecarousleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomecarousleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomecarousleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
