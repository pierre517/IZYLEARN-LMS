import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common'
import { AxiosError } from 'axios'
import { Request, Response } from 'express'

@Catch(AxiosError)
export class AxiosExceptionFilterFilter implements ExceptionFilter {
  catch(exception: AxiosError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    response
      .status(400)
      .json({
        statusCode: 400,
        timestamp: new Date().toISOString(),
        path: request.url,
        messagePerso: 'Erreur HttpCLient',
      });
  }
}
