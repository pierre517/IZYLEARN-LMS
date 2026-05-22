import { HttpClient } from '@angular/common/http'
import { inject, Injectable, signal } from '@angular/core'
import { NgForm } from '@angular/forms'
import { APP_CONFIG } from '@app/config'
import {
  Candidacy,
  createNewCandidacy,
  Trainings,
} from '@izylearn/shared/models'

@Injectable({
  providedIn: 'root',
})
export class InscriptionService {
  private appConfig = inject<any>(APP_CONFIG)   // ← EN PREMIER
  private http = inject(HttpClient)
  private urlTraining =
    this.appConfig.apiTrainingBaseURL + '/training-modules/trainings'
  private urlCandidacy =
    this.appConfig.apiCandidacyBaseURL + '/api-candidacy/new'
  private _candidacy: Candidacy = createNewCandidacy()

  private _trainings = signal<Trainings>([])
  readonly trainings = this._trainings.asReadonly()

  private _responseAPI = signal<string>('')
  readonly responseAPI = this._responseAPI.asReadonly()

  //le code postal n'est pas gerer actuelement
  public createCandidacy(form: NgForm) {
    this._candidacy.lastname = form.value.lastname
    this._candidacy.firstname = form.value.firstname
    this._candidacy.email = form.value.mail
    this._candidacy.tel = form.value.tel
    this._candidacy.adress =
      form.value.num +
      '/' +
      form.value.street +
      '/' +
      form.value.complement +
      '/' +
      form.value.town +
      '/' +
      form.value.postal
    this._candidacy.uuidTraining = form.value.uuidTraining
    this._candidacy.info = form.value.info
    this.sendCandidacy(this._candidacy)
  }

  private sendCandidacy(candidacy: Candidacy) {
    this.http.post<any>(this.urlCandidacy, candidacy).subscribe({
      next: (result) => {
        this._responseAPI.set(result)
      },
    })
  }

  private loadTraining() {
    this.http
      .get(this.urlTraining, {
        headers: {
          origin: this.appConfig.baseURL,
        },
      })
      .subscribe({
        next: (result: any) => {
          this._trainings.set(result)
        },
      })
  }

  constructor() {
    this.loadTraining()
  }
}
