import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { RouterModule } from '@angular/router'
import { AbstractFeaturesComponent } from './abstract-features/abstract-features.component'
import { IzywsTemplatesComponent } from './izyws-templates/izyws-templates.component'
import { NavbarComponent } from './navbar/navbar.component'
import { StatsComponent } from './stats/stats.component'

@NgModule({
    imports: [
        CommonModule,
        RouterModule,
        NavbarComponent,
        StatsComponent,
        AbstractFeaturesComponent,
        IzywsTemplatesComponent
    ],

    exports: [NavbarComponent, StatsComponent, AbstractFeaturesComponent],
})
export class WebsiteSectionsModule {}
