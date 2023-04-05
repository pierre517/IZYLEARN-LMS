import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { AbstractFeaturesComponent } from './abstract-features/abstract-features.component'
import { NavbarComponent } from './navbar/navbar.component'
import { StatsComponent } from './stats/stats.component'
import { IzywsTemplatesComponent } from './izyws-templates/izyws-templates.component'

@NgModule({
  imports: [CommonModule],
  declarations: [
    NavbarComponent,
    StatsComponent,
    AbstractFeaturesComponent,
    IzywsTemplatesComponent,
  ],
  exports: [NavbarComponent, StatsComponent, AbstractFeaturesComponent],
})
export class WebsiteSectionsModule {}
