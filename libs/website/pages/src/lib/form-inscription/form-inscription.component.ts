import { CommonModule } from '@angular/common'
import { HttpClientModule } from '@angular/common/http'
import { Component } from '@angular/core'
import { FormsModule, NgForm } from '@angular/forms'
import { InscriptionService } from './services/inscription.service'

@Component({
  selector: 'izylearn-form-inscription',
  templateUrl: './form-inscription.component.html',
  styleUrls: ['./form-inscription.component.scss'],
  standalone:true, imports: [HttpClientModule, CommonModule,FormsModule],providers:[InscriptionService]
})
export class FormInscriptionComponent{

  _trainings$ = this.inscriptionService.training$
  message=""
  _responseAPI$ = this.inscriptionService.responseAPI$.subscribe({
    next:(message)=>{
      this.message = message
      console.log(this.message)
    }
  }
  )


  lastname=""
  firstname=""
  tel=""
  mail=""
  num=""
  street=""
  complement=""
  postal=""
  town=""
  uuidTraining=""
  info=""
  /**
   * methode liée au bouton validation
   * @param form a revoir, je ne recup plus les info la
   */
  onSubmitForm(form: NgForm){
    this.inscriptionService.createCandidacy(form)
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

  constructor(private inscriptionService: InscriptionService) {}
}
