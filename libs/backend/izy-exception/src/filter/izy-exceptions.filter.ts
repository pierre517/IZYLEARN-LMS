import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common'
import { Request, Response } from 'express'
import { IzyException } from '../exception/izy-exception'

@Catch(IzyException)
export class IzyExceptionsFilter implements ExceptionFilter {
  catch(exception: IzyException, host: ArgumentsHost) {
    const ctx = host.switchToHttp()
    const response = ctx.getResponse<Response>()
    const request = ctx.getRequest<Request>()
    const status = exception.getStatus()
    const message = exception.message
    const name = exception.name

    response.status(status).json({
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      nameException: name,
      messageException: message,
      messageFilter: 'Depuis HttpFilter',
    })
  }
}
