import { ComponentFixture, TestBed } from '@angular/core/testing'

import { AbstractFeaturesComponent } from './abstract-features.component'

describe('AbstractFeaturesComponent', () => {
  let component: AbstractFeaturesComponent
  let fixture: ComponentFixture<AbstractFeaturesComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AbstractFeaturesComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(AbstractFeaturesComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
