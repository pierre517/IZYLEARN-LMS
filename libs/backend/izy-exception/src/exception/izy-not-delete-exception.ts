import { HttpStatus } from '@nestjs/common'
import { IzyException } from './izy-exception'

export class IzyNotDeleteException extends IzyException {
  constructor(name) {
    super(
      `La suppression de '${name}'n'a pas put être effectuée`,
      HttpStatus.NOT_ACCEPTABLE
    )
  }
}

export class IzyNotArchiveException extends IzyException {
  constructor(name) {
    super(
      `L' archivage de '${name}'n'a pas put être effectuée`,
      HttpStatus.NOT_ACCEPTABLE
    )
  }
}
