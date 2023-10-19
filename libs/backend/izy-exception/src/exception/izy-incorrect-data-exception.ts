import { HttpStatus } from "@nestjs/common"
import { IzyException } from "./izy-exception"

export class IzyIncorrectDataException extends IzyException {
  constructor(name:string) {
    super(`Les données (${name})fournies ne sont pas celles attendus`, HttpStatus.NOT_ACCEPTABLE);
  }
}
