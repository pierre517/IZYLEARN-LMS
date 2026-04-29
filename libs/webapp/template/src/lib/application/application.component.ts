import { Component, ElementRef, ViewChild } from '@angular/core'
import { NbSidebarState, NbLayoutModule, NbSidebarModule, NbButtonModule, NbIconModule } from '@nebular/theme'
import { RouterOutlet } from '@angular/router';
import { SidebarControlsComponent } from '../sidebar-controls/sidebar-controls.component';
import { NavigationComponent } from '../navigation/navigation.component';
import { NgClass } from '@angular/common';

@Component({
    selector: 'izylearn-template-app',
    templateUrl: './application.component.html',
    styleUrls: ['./application.component.scss'],
    standalone: true,
    imports: [
        NbLayoutModule,
        NgClass,
        NavigationComponent,
        NbSidebarModule,
        NbButtonModule,
        NbIconModule,
        SidebarControlsComponent,
        RouterOutlet,
    ],
})
export class ApplicationComponent {
  menuCollapse: NbSidebarState = 'compacted'

  @ViewChild('collapsator') collapsator!: any

  /**
   * On vire le focus du bouton après le changement d'état du menu
   * on passe le menu de  : compact (juste les icones) a étiré
   */
  menuStateChange() {
    ;(
      (this.collapsator['hostElement'] as ElementRef)
        .nativeElement as HTMLButtonElement
    ).blur()
    this.menuCollapse =
      this.menuCollapse === 'compacted' ? 'expanded' : 'compacted'
  }
}
