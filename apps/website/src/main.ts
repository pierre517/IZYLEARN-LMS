import { enableProdMode, importProvidersFrom } from '@angular/core'
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic'


import { environment } from './environments/environment'
import { AppComponent } from './app/app.component';
import { LandingComponent, InscriptionPageComponent } from '@izylearn/website/pages';
import { withEnabledBlockingInitialNavigation, provideRouter } from '@angular/router';
import { withInterceptorsFromDi, provideHttpClient } from '@angular/common/http';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { APP_CONFIG } from '@app/config';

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
