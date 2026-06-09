import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { Component, inject } from '@angular/core'
import { FormsModule, NgForm } from '@angular/forms'
import { Candidacy, createNewCandidacy } from '@izylearn/shared/models'
import { Store } from '@ngrx/store'
import { inscriptionActions } from '../store/inscription.actions'
import { inscriptionFeature } from '../store/inscription.reducer'

@Component({
  selector: 'izylearn-form-inscription',
  templateUrl: './form-inscription.component.html',
  styleUrls: ['./form-inscription.component.scss'],
  standalone: true,
  imports: [HttpClientModule, CommonModule, FormsModule],
})
export class FormInscriptionComponent {
  private store = inject(Store)

  trainings = this.store.selectSignal(inscriptionFeature.selectTrainings)
  message = this.store.selectSignal(inscriptionFeature.selectResponseAPI)

  lastname = ''
  firstname = ''
  tel = ''
  mail = ''
  num = ''
  street = ''
  complement = ''
  postal = ''
  town = ''
  uuidTraining = ''
  info = ''

  onSubmitForm(form: NgForm) {
    const candidacy: Candidacy = {
      ...createNewCandidacy(),
      lastname: form.value.lastname,
      firstname: form.value.firstname,
      email: form.value.mail,
      tel: form.value.tel,
      adress:
        form.value.num +
        '/' +
        form.value.street +
        '/' +
        form.value.complement +
        '/' +
        form.value.town +
        '/' +
        form.value.postal,
      uuidTraining: form.value.uuidTraining,
      info: form.value.info,
    }
    this.store.dispatch(inscriptionActions.sendCandidacy({ candidacy }))
  }


  /*** system de validation du formulaire */
  verifTel(): boolean{
    const regex = new RegExp("(01|02|03|04|05|06|07|08|09)[ \\.\\-]?[0-9]{2}[ \\.\\-]?[0-9]{2}[ \\.\\-]?[0-9]{2}[ \\.\\-]?[0-9]{2}")
    if(this.tel.match(regex)){
      return true
    }
    return false
  }
  verifMail(): boolean{
    const regex = new RegExp("[A-Za-z0-9](([_\\.\\-]?[a-zA-Z0-9]+)*)@([A-Za-z0-9]+)(([_\\.\\-]?[a-zA-Z0-9]+)*)\\.([A-Za-z]{2,})")
    if(this.mail.match(regex)){
      return true
    }
    return false
  }
  verifLastName(): boolean{
    const regex = new RegExp("[a-zA-ZÀ-ÿ]+")
    if(this.lastname.match(regex)){
      return true
    }
    return false
  }
  verifFirstName(): boolean{
    const regex = new RegExp("[a-zA-ZÀ-ÿ]+")
    if(this.firstname.match(regex)){
      return true
    }
    return false
  }
  verifTraining(): boolean{
    if(this.uuidTraining !== ""){
      return true
    }
    return false
  }

  formControl(){
    if( this.verifTraining() && this.verifLastName() && this.verifLastName() && this.verifMail() && this.verifTel()){
      return true
    }
    return false
  }
}
