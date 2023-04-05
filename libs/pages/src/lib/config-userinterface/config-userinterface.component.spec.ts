import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfigUserinterfaceComponent } from './config-userinterface.component';

describe('ConfigUserinterfaceComponent', () => {
  let component: ConfigUserinterfaceComponent;
  let fixture: ComponentFixture<ConfigUserinterfaceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigUserinterfaceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigUserinterfaceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
