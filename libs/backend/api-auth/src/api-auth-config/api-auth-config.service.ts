import { Injectable } from '@nestjs/common'
import { environment } from '../environments/environment'

@Injectable()
export class ApiAuthConfigService {
  public static url = environment.authURL
}
