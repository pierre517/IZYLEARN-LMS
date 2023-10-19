import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"

export class IzyUnauthorizedException extends IzyException {
  constructor() {
    super('Unauthorized', HttpStatus.UNAUTHORIZED);
  }
}
