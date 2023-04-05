import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { WebsiteSectionsModule } from '@izylearn/website-sections'
import { LandingComponent } from './landing/landing.component'

@NgModule({
  imports: [CommonModule, WebsiteSectionsModule],
  declarations: [LandingComponent],
  exports: [LandingComponent],
})
export class WebsitePagesModule {}
