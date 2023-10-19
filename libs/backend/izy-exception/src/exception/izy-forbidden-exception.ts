import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"


export class IzyForbiddenException extends IzyException {
  constructor() {
    super('Forbidden', HttpStatus.FORBIDDEN);
  }
}
