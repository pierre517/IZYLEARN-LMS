import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyForbiddenException extends HttpException {
  constructor() {
    super('Forbidden', HttpStatus.FORBIDDEN);
  }
}
