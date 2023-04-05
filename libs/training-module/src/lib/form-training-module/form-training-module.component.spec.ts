import { ComponentFixture, TestBed } from '@angular/core/testing'

import { FormTrainingModuleComponent } from './form-training-module.component'

describe('FormTrainingModuleComponent', () => {
  let component: FormTrainingModuleComponent
  let fixture: ComponentFixture<FormTrainingModuleComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormTrainingModuleComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(FormTrainingModuleComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
