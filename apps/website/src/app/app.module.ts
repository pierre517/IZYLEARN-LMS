import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'
import { RouterModule } from '@angular/router'
import { InscriptionPageComponent, LandingComponent } from '@izylearn/website/pages'

import { HttpClientModule } from '@angular/common/http'
import { APP_CONFIG } from '@app/config'
import { environment } from '../environments/environment'
import { AppComponent } from './app.component'
import { NxWelcomeComponent } from './nx-welcome.component'



@NgModule({
    declarations: [AppComponent],
    imports: [
        BrowserModule,
        HttpClientModule,
        RouterModule.forRoot([
            {
                path: '',
                component: LandingComponent,
            },
            {
                path: 'inscription',
                component: InscriptionPageComponent
            }
        ], { initialNavigation: 'enabledBlocking' }),
        NxWelcomeComponent
    ],
    providers: [
        {
            provide: APP_CONFIG,
            useValue: environment,
        },
    ],
    bootstrap: [AppComponent],
})
export class AppModule {}
