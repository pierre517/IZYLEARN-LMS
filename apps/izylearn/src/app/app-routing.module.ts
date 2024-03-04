import { NgModule } from '@angular/core'

import { RouterModule, Routes } from '@angular/router'

const routes: Routes = [
  {
    path: '',

    loadChildren: () =>
      import('@izylearn/webapp/pages').then((m) => m.PagesModule),
  },
]

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      onSameUrlNavigation: 'reload',
      useHash: false,
    }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
