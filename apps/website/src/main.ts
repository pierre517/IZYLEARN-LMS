import { enableProdMode, importProvidersFrom } from '@angular/core'


import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser'
import { provideRouter, withEnabledBlockingInitialNavigation } from '@angular/router'
import { APP_CONFIG } from '@app/config'
import { InscriptionPageComponent, LandingComponent, inscriptionEffects, inscriptionFeature } from '@izylearn/website/pages'
import { provideEffects } from '@ngrx/effects'
import { provideState, provideStore } from '@ngrx/store'
import { AppComponent } from './app/app.component'
import { environment } from './environments/environment'

if (environment.production) {
  enableProdMode()
}

bootstrapApplication(AppComponent, {
    providers: [
        importProvidersFrom(BrowserModule),
        {
            provide: APP_CONFIG,
            useValue: environment,
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideStore(),
        provideEffects(inscriptionEffects),
        provideState(inscriptionFeature),
        provideRouter([
            {
                path: '',
                component: LandingComponent,
            },
            {
                path: 'inscription',
                component: InscriptionPageComponent
            }
        ], withEnabledBlockingInitialNavigation()),
    ]
})
  .catch((err) => console.error(err))
