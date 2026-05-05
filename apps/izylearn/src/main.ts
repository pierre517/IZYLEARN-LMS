import { enableProdMode, importProvidersFrom } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';


import { environment } from './environments/environment';
import { AppComponent } from './app/app.component';
import { AppRoutingModule } from './app/app-routing.module';
import { NbEvaIconsModule } from '@nebular/eva-icons';
import { NbThemeModule, NbLayoutModule, NbMenuModule, NbDialogModule, NbSidebarModule, NbToastrModule, NbGlobalPhysicalPosition } from '@nebular/theme';
import { provideAnimations } from '@angular/platform-browser/animations';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { APP_CONFIG } from '@app/config';
import { ReviewInterceptor } from '@izylearn/relecture/webapp/reviewing';
import { TokenizerInterceptor } from '@izylearn/webapp/authentication';
import { HTTP_INTERCEPTORS, withInterceptorsFromDi, provideHttpClient } from '@angular/common/http';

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
    ]
})
  .catch((err) => console.error(err));
