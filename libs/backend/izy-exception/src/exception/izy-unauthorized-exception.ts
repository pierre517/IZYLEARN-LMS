import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyUnauthorizedException extends HttpException {
  constructor() {
    super('Unauthorized', HttpStatus.UNAUTHORIZED);
  }
}
