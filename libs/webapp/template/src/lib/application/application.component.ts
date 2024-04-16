import { Component, ElementRef, ViewChild } from '@angular/core'
import { NbSidebarState } from '@nebular/theme'

@Component({
  selector: 'izylearn-template-app',
  templateUrl: './application.component.html',
  styleUrls: ['./application.component.scss'],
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
