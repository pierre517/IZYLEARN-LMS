import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyEnglishException extends HttpException {
  constructor() {
    super('not made for that', HttpStatus.I_AM_A_TEAPOT);
  }
}
