import { AbstractLoggedUser, Candidacy } from '@izylearn/shared/models'
import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt/dist/jwt.service'
import { environment } from '../lib/environments/environment'

@Injectable()
export class MailService {
  private SECRET = environment.tokens.find((t) => t.name === 'MAIL').secret
  constructor(private readonly jwt: JwtService) {}

  generateTokenForConfirmationMail(candidacy: Candidacy) {
    return this.jwt.sign(
      {
        uuid: candidacy.uuidAccount,
      },
      {
        secret: this.SECRET,
        expiresIn: '2d',
      }
    )
  }

  /**
   *
   * @param token
   * @returns
   */

  verifyToken(token: string): boolean {
    try {
      this.jwt.verify(token, { secret: this.SECRET })
      return true
    } catch (err) {
      console.warn("le token n'est pas valide")
      return false
    }
  }

  getPayload(token: string): AbstractLoggedUser | { uuid: string } {
    try {
      return this.jwt.verify(token, { secret: this.SECRET })
    } catch (err) {
      return undefined
    }
  }
}
