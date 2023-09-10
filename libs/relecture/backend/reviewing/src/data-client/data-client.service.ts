import { AbstractReviewable } from '@izylearn/shared/models'
import { BackendMessage } from '@izylearn/webapp/notifications'
import { HttpService } from '@nestjs/axios'
import { Injectable } from '@nestjs/common'
import { AxiosResponse } from 'axios'
import { catchError, lastValueFrom, map, of } from 'rxjs'

@Injectable()
export class DataClientService {
  constructor(private client: HttpService) {}

  async sendToService(
    data: AbstractReviewable,
    method: 'POST' | 'PUT' | 'DELETE',
    follow: string
  ): Promise<boolean | BackendMessage> {
    return await lastValueFrom(
      this.client
        .request<boolean>({
          method,
          data: data.reviewable,
          baseURL: follow,
          headers: {
            origin: 'http://localhost:7002',
          },
          responseType: 'json',
        })
        .pipe(
          map((r: AxiosResponse) => {
            if ([200, 201].includes(r.status)) return r.data as BackendMessage
            return false
          }),
          catchError((r) => {
            return of(false)
          })
        )
    )
  }
}
