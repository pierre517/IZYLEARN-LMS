import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"

export class IzyNotFoundException extends IzyException {
  constructor(name) {
    super(`${name} n'a pas été trouvé `, HttpStatus.NOT_ACCEPTABLE);
  }
}
