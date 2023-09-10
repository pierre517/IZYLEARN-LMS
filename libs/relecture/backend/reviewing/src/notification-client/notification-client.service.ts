import { Reviewable } from '@izylearn/shared/models'
import { Injectable } from '@nestjs/common'

@Injectable()
export class NotificationClientService {
  /**
   * cette methode envoie l'objet a relire a l'api de notification
   * a voir si c'est une api a part ou une lib (un service à injecter dans les différentes apps)
   * @param reviewable objet donnant les infos necessaires aux notifications
   */
  notifyReadyForReview(reviewable: Reviewable): void {
    console.log('notify')
  }
}
