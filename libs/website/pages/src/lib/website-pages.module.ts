import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { WebsiteSectionsModule } from '@izylearn/website/sections'
import { FormInscriptionComponent } from "./form-inscription/form-inscription.component"
import { InscriptionPageComponent } from './inscription-page/inscription-page.component'
import { LandingComponent } from './landing/landing.component'

@NgModule({
    exports: [LandingComponent],
    imports: [
        CommonModule,
        WebsiteSectionsModule,
        FormInscriptionComponent,
        LandingComponent,
        InscriptionPageComponent
    ],
})
export class WebsitePagesModule {}
