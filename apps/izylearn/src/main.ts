import { enableProdMode, importProvidersFrom } from '@angular/core'


import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi } from '@angular/common/http'
import { bootstrapApplication, BrowserModule } from '@angular/platform-browser'
import { provideAnimations } from '@angular/platform-browser/animations'
import { APP_CONFIG } from '@app/config'
import { ReviewInterceptor } from '@izylearn/relecture/webapp/reviewing'
import { authEffects, authFeature, TokenizerInterceptor } from '@izylearn/webapp/authentication'
import { repositoryEffects, repositoryFeature } from '@izylearn/webapp/repository'
import { modulesEffects, modulesFeature } from '@izylearn/webapp/training-module'
import { NbEvaIconsModule } from '@nebular/eva-icons'
import { NbDialogModule, NbGlobalPhysicalPosition, NbLayoutModule, NbMenuModule, NbSidebarModule, NbThemeModule, NbToastrModule } from '@nebular/theme'
import { provideEffects } from '@ngrx/effects'
import { provideState, provideStore } from '@ngrx/store'
import { provideStoreDevtools } from '@ngrx/store-devtools'
import { AppRoutingModule } from './app/app-routing.module'
import { AppComponent } from './app/app.component'
import { environment } from './environments/environment'

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
    providers: [
        importProvidersFrom(BrowserModule, NbThemeModule.forRoot({ name: 'default' }), NbLayoutModule, NbEvaIconsModule, AppRoutingModule, NbMenuModule.forRoot(), NbDialogModule.forRoot({}), NbSidebarModule.forRoot(), NbToastrModule.forRoot({
            position: NbGlobalPhysicalPosition.TOP_RIGHT,
        })),
        {
            provide: HTTP_INTERCEPTORS,
            useClass: TokenizerInterceptor,
            multi: true,
        },
        // {
        //   provide: HTTP_INTERCEPTORS,
        //   useClass: NotifToastInterceptor,
        //   multi: true,
        // },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: ReviewInterceptor,
            multi: true,
        },
        {
            provide: APP_CONFIG,
            useValue: environment,
        },
        provideAnimations(),
        provideHttpClient(withInterceptorsFromDi()),
        provideStore(),
        provideEffects(repositoryEffects),
        provideEffects(authEffects),
        provideState(authFeature),
        provideState(repositoryFeature),
        provideStoreDevtools({ maxAge: 25, logOnly: environment.production }),
        provideEffects(modulesEffects),
        provideState(modulesFeature),
    ]
})
  .catch((err) => console.error(err));
