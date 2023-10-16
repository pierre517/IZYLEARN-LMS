import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyNotFoundException extends HttpException {
  constructor(name) {
    super(`${name} n'a pas été trouvé `, HttpStatus.NOT_ACCEPTABLE);
  }
}
