import { Injectable } from '@nestjs/common'
import { environment } from '../environments/environment'

@Injectable()
export class ApiAuthConfigService {
  public static url = environment.authURL
  public static datasPath = environment.datasPath
  public static candidacyURL = environment.candidacyURL
  public static accountURL = environment.accountURL
  public static trainingURL = environment.trainingURL
  public static guardURL = environment.guardURL
  public static appURL = environment.appURL
  public static webURL = environment.webURL

  public static json() {
    return {
      url: ApiAuthConfigService.url,
      datasPath: ApiAuthConfigService.datasPath,
      candidacyURL: ApiAuthConfigService.candidacyURL,
      accountURL: ApiAuthConfigService.accountURL,
      trainingURL: ApiAuthConfigService.trainingURL,
      guardURL: ApiAuthConfigService.guardURL,
      appURL: ApiAuthConfigService.appURL,
      webURL: ApiAuthConfigService.webURL,
    }
  }
}
