import { ComponentFixture, TestBed } from '@angular/core/testing'

import { PageAccountsComponent } from './page-accounts.component'

describe('PageAccountsComponent', () => {
  let component: PageAccountsComponent
  let fixture: ComponentFixture<PageAccountsComponent>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PageAccountsComponent],
    }).compileComponents()

    fixture = TestBed.createComponent(PageAccountsComponent)
    component = fixture.componentInstance
    fixture.detectChanges()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
