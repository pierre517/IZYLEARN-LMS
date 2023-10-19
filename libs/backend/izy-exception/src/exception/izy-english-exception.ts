import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"

export class IzyEnglishException extends IzyException {
  constructor() {
    super('not made for that', HttpStatus.I_AM_A_TEAPOT);
  }
}
