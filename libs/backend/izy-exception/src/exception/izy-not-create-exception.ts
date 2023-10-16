
import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyNotCreateException extends HttpException {
  constructor(name) {
    super(`La sauvegarde de '${name}'n'a pas put être effectuée `, HttpStatus.NOT_ACCEPTABLE)
  }
}
