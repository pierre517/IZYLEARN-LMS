
import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyNotDeleteException extends HttpException {
  constructor(name) {
    super(`La suppression de '${name}'n'a pas put être effectuée`, HttpStatus.NOT_ACCEPTABLE);
  }
}
