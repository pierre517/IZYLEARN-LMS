import { IzyNotCreateException, IzyNotDeleteException, IzyNotFoundException, IzyNotUpdateException } from '@izylearn//backend//izy-exception'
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
  private PATH = environment.datasPath
  private _candidacies: Candidacies = []

  public get candidacies(): Candidacies {
    return this._candidacies
  }

  public create(candidacy: Candidacy): BackendMessage {
    try {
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
    } catch (error) {
      throw new IzyNotCreateException("candidacy")
    }
  }

  async getToken(candidacy: Candidacy): Promise<string> {
    try {
      const respons = await lastValueFrom(
        this.httpClient.post<string>(
          environment.apiAuth + '/mailConfirmation',
          candidacy
        )
      )
      const token = respons.data
      return token
    } catch (error) {
      throw new IzyNotCreateException("token for confirmation mail")
    }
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
    try {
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
    } catch (error) {
      throw new IzyNotCreateException("account")
    }
  }

  public remove(uuid: string): BackendMessage {
    const index = this._candidacies.findIndex(
      (candidat) => candidat.uuidAccount === uuid
    )
    if (index === -1) {
      throw new IzyNotFoundException("candidature")
    }
    try {
      this._candidacies.splice(index, 1)
      const message = {
        status: 200,
        state: 'SUCCESS',
        operation: 'SUPPRESSION',
        message: '',
      } as BackendMessage
      return message
    } catch {
      throw new IzyNotDeleteException("candidacy")
    }
  }

  public update(candidacy: Candidacy): BackendMessage {
    const index = this._candidacies.findIndex(
      (candidat) => candidat.uuidAccount === candidacy.uuidAccount
    )
    if (index === -1) {
      throw new IzyNotUpdateException('candidacy')
    }
    try {
      this._candidacies.splice(index, 1, candidacy)
      const message = {
        status: 200,
        state: 'SUCCESS',
        operation: 'MISE A JOUR',
        message: '',
      } as BackendMessage
      return message
    } catch {
      throw new IzyNotUpdateException("candidacy")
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
