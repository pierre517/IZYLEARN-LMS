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
}
