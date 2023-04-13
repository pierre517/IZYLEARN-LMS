import { ComponentFixture, TestBed } from '@angular/core/testing'

import { IzywsTemplatesComponent } from './izyws-templates.component'

describe('IzywsTemplatesComponent', () => {
  let component: IzywsTemplatesComponent
  let fixture: ComponentFixture<IzywsTemplatesComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IzywsTemplatesComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(IzywsTemplatesComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
