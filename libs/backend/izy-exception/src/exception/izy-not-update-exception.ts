import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyNotUpdateException extends HttpException {
  constructor(name) {
    super(`La modification de '${name}'n'a pas put être effectuée`, HttpStatus.NOT_ACCEPTABLE);
  }
}
