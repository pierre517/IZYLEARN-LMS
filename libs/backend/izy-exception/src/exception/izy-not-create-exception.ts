
import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"

export class IzyNotCreateException extends IzyException {
  constructor(name) {
    super(`La sauvegarde de '${name}'n'a pas put être effectuée `, HttpStatus.NOT_ACCEPTABLE)
  }
}
