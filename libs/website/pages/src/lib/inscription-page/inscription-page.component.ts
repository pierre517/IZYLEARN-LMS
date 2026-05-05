import { Component } from '@angular/core'
import { FormInscriptionComponent } from '../form-inscription/form-inscription.component';
import { NavbarComponent } from '../../../../sections/src/lib/navbar/navbar.component';

@Component({
    selector: 'izylearn-inscription-page',
    templateUrl: './inscription-page.component.html',
    styleUrls: ['./inscription-page.component.scss'],
    standalone: true,
    imports: [NavbarComponent, FormInscriptionComponent],
})
export class InscriptionPageComponent{

}
