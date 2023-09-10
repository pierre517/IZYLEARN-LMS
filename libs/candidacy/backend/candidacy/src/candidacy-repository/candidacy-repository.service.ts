import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import {
  Account,
  Candidacies,
  Candidacy,
  createClearAccount,
} from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'fs'
import { lastValueFrom } from 'rxjs'
import { environment } from '../../../environments/environment'

@Injectable()
export class CandidacyRepositoryService {
  private PATH = ApiAuthConfigService.datasPath
  private _candidacies: Candidacies = []

  public get candidacies(): Candidacies {
    return this._candidacies
  }

  public create(candidacy: Candidacy): BackendMessage {
    this._candidacies.push(candidacy)
    this.persist()
    return {
      operation: 'CREATION',
      state: 'SUCCESS',
      status: 200,
      message:
        'Le candidat ' +
        candidacy.lastname +
        ' , ' +
        candidacy.firstname +
        ' à bien été créé.',
      payload: candidacy,
    }
  }

  async getToken(candidacy: Candidacy): Promise<string> {
    const respons = await lastValueFrom(
      this.httpClient.post<string>(
        environment.apiAuth + '/mailConfirmation',
        candidacy
      )
    )
    const token = respons.data
    return token
  }

  /*** le contenu de cette methode sera retravaillé quand l'api mail sera prete */
  public sendMail(token: string, candidacy: Candidacy) {
    const route = 'https://localhost:6699/#/register-candidacy?token=' + token
    this.httpClient
      .post(environment.apiMail + '/api-mail/validation', {
        lien: route,
        candidacy: candidacy,
      })
      .subscribe()
  }

  async createAccount(candidacy: Candidacy): Promise<Account> {
    let account: Account = createClearAccount()
    account.email = candidacy.email
    account.username = candidacy.lastname
    const respons = await lastValueFrom(
      this.httpClient.post<Account>(
        environment.apiAccount + '/candidacy/new',
        account,
        {
          headers: {
            origin: environment.baseURL,
          },
        }
      )
    )
    account = respons.data
    return account
  }

  public remove(uuid: string): BackendMessage {
    const index = this._candidacies.findIndex(
      (candidat) => candidat.uuid === uuid
    )
    if (index === -1) {
      return {
        status: 500,
        state: 'ERROR',
        operation: 'SUPPRESSION',
        message: "Le module de formation n'existe pas dans la base de données",
      }
    } else {
      this._candidacies.splice(index, 1)
      const message = {
        status: 200,
        state: 'SUCCESS',
        operation: 'SUPPRESSION',
        message: '',
      } as BackendMessage
      return message
    }
  }

  public update(candidacy: Candidacy): BackendMessage {
    const index = this._candidacies.findIndex(
      (candidat) => candidat.uuid === candidacy.uuid
    )
    if (index === -1) {
      return {
        status: 500,
        state: 'ERROR',
        operation: 'MISE A JOUR',
        message: "Le module de formation n'existe pas dans la base de données",
      }
    } else {
      this._candidacies.splice(index, 1, candidacy)
      const message = {
        status: 200,
        state: 'SUCCESS',
        operation: 'MISE A JOUR',
        message: '',
      } as BackendMessage
      return message
    }
  }

  private persist() {
    const datas = []
    datas.push(...this._candidacies)
    writeFileSync(this.PATH + 'candidacy.json', JSON.stringify(datas), {
      encoding: 'utf8',
    })
  }

  constructor(private httpClient: HttpService) {
    if (!existsSync(this.PATH)) {
      mkdirSync(this.PATH)
    }

    if (!existsSync(this.PATH + 'candidacy.json')) {
      writeFileSync(this.PATH + 'candidacy.json', JSON.stringify([]), {
        encoding: 'utf8',
      })
    }

    this._candidacies = JSON.parse(
      readFileSync(this.PATH + 'candidacy.json', {
        encoding: 'utf8',
      })
    )
  }
}
