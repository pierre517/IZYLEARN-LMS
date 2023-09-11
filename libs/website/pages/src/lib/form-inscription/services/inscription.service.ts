import { HttpClient } from '@angular/common/http'
import { Inject, Injectable } from '@angular/core'
import { NgForm } from '@angular/forms'
import { APP_CONFIG } from '@app/config'
import {
  Candidacy,
  createNewCandidacy,
  Trainings,
} from '@izylearn/shared/models'
import { BehaviorSubject, Observable } from 'rxjs'

@Injectable({
  providedIn: 'root',
})
export class InscriptionService {
  private urlTraining =
    this.appConfig.apiTrainingBaseURL + '/training-modules/trainings'
  private urlCandidacy =
    this.appConfig.apiCandidacyBaseURL + '/api-candidacy/new'
  private _trainings$: BehaviorSubject<Trainings> =
    new BehaviorSubject<Trainings>([])
  private _candidacy: Candidacy = createNewCandidacy()

  public get training$(): Observable<Trainings> {
    return this._trainings$
  }

  private _responseAPI$: BehaviorSubject<string> = new BehaviorSubject<string>(
    ''
  )
  public get responseAPI$(): Observable<string> {
    return this._responseAPI$
  }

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
        this._responseAPI$.next(result)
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
          this._trainings$.next(result)
        },
      })
  }

  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private appConfig: any
  ) {
    this.loadTraining()
    console.log('this.urlTraining', this.urlTraining)
    console.log('this.urlCandidacy', this.urlCandidacy)
  }
}
