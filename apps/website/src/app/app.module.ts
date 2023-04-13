import { NgModule } from '@angular/core'
import { BrowserModule } from '@angular/platform-browser'

import { RouterModule } from '@angular/router'
import { LandingComponent } from '@izylearn/website/pages'
import { AppComponent } from './app.component'
import { NxWelcomeComponent } from './nx-welcome.component'

@NgModule({
  declarations: [AppComponent, NxWelcomeComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot(
      [
        {
          path: '',
          component: LandingComponent,
        },
      ],
      { initialNavigation: 'enabledBlocking' }
    ),
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
