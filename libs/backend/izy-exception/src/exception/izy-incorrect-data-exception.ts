import { HttpException, HttpStatus } from "@nestjs/common"

export class IzyIncorrectDataException extends HttpException {
  constructor(name:string) {
    super(`Les données (${name})fournies ne sont pas celles attendus`, HttpStatus.NOT_ACCEPTABLE);
  }
}
