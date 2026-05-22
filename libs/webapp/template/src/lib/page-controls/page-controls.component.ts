import { ComponentType } from '@angular/cdk/overlay'
import { NgFor, NgIf } from '@angular/common'
import { Component, inject } from '@angular/core'
import { ResolveEnd, Router } from '@angular/router'
import {
  AccountFormComponent,
  ProfileFormComponent,
} from '@izylearn/webapp/accounts'
import { NbButtonModule, NbDialogService, NbIconModule, NbTooltipModule } from '@nebular/theme'
enum IconPosition {
  LEFT,
  RIGHT,
}

interface IzyPageControl {
  title: string
  icon?: {
    text: string
    tag: string
    position?: IconPosition
  }
  link?: string
  container?: ComponentType<any>
  tooltip?: string
}
declare type IzyPageControls = IzyPageControl[]
const ACCOUNTS_CONTROLS: IzyPageControls = [
  {
    title: 'ajouter un compte',
    icon: {
      text: 'Ajouter',
      tag: 'person-add-outline',
    },
    container: AccountFormComponent,
    tooltip: 'ajoute un ou plusieurs comptes via le formulaire de création',
  },
  {
    title: 'importer des comptes',
    icon: {
      text: 'importer',
      tag: 'download-outline',
    },
    tooltip:
      'Ajouter un fichier CSV contenant la liste des comptes à importer dans IZYLEARN',
  },
  {
    title: 'exporter les comptes',
    icon: {
      text: 'exporter',
      tag: 'upload-outline',
    },
    tooltip:
      'Exporte tous les comptes enregistrés dans IZYLEARN et les enregistre au format CSV',
  },
]

const PROFILES_CONTROLS: IzyPageControls = [
  {
    title: 'Ajouter un profil',
    icon: {
      text: 'Ajouter',
      tag: 'plus-circle-outline',
    },
    container: ProfileFormComponent,
    tooltip:
      'Ajouter un profil / rôle pour définir les fonctionnalités disponibles ',
  },
]

@Component({
    selector: 'izylearn-template-page-controls',
    templateUrl: './page-controls.component.html',
    styleUrls: ['./page-controls.component.scss'],
    standalone: true,
    imports: [
        NgFor,
        NbButtonModule,
        NbTooltipModule,
        NgIf,
        NbIconModule,
    ],
})
export class PageControlsComponent {
  private router = inject(Router)
  private dialog = inject(NbDialogService)
  controls: IzyPageControls = []
  constructor() {
    this.changeControls(this.router.url)
    this.router.events.subscribe((routerEvents: any) => {
      if (routerEvents instanceof ResolveEnd) {
        this.changeControls(routerEvents.url)
      }
    })
  }

  changeControls(url: string) {
    switch (url) {
      case '/accounts':
        this.controls = ACCOUNTS_CONTROLS
        break
      case '/profiles':
        this.controls = PROFILES_CONTROLS
        break

      default:
        this.controls = []
    }
  }

  open(component: ComponentType<any> | undefined) {
    if (component) this.dialog.open(component)
  }
}
