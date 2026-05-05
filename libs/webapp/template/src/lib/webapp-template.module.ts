import { CommonModule } from '@angular/common'
import { NgModule } from '@angular/core'
import { RouterModule } from '@angular/router'
import {
  NbActionsModule,
  NbBadgeModule,
  NbButtonModule,
  NbCardModule,
  NbContextMenuModule,
  NbIconModule,
  NbLayoutModule,
  NbMenuModule,
  NbSidebarModule,
  NbTooltipModule,
  NbUserModule,
} from '@nebular/theme'
import { ApplicationComponent } from './application/application.component'
import { NavigationComponent } from './navigation/navigation.component'
import { PageControlsComponent } from './page-controls/page-controls.component'
import { SidebarControlsComponent } from './sidebar-controls/sidebar-controls.component'
@NgModule({
    imports: [
        CommonModule,
        NbLayoutModule,
        NbUserModule,
        NbIconModule,
        NbContextMenuModule,
        NbButtonModule,
        NbSidebarModule,
        NbCardModule,
        NbMenuModule,
        NbBadgeModule,
        NbTooltipModule,
        NbActionsModule,
        RouterModule.forChild([]),
        ApplicationComponent,
        NavigationComponent,
        PageControlsComponent,
        SidebarControlsComponent,
    ],
    exports: [
        ApplicationComponent,
        NavigationComponent,
        PageControlsComponent,
        SidebarControlsComponent,
    ],
})
export class WebappTemplateModule {}
