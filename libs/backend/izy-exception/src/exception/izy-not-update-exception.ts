import { HttpStatus } from '@nestjs/common'
import { IzyException } from './izy-exception'

export class IzyNotUpdateException extends IzyException {
  constructor(name) {
    super(
      `La modification de '${name}'n'a pas put être effectuée`,
      HttpStatus.NOT_ACCEPTABLE
    )
  }
}

export class IzyNotUpdateProfilesOnAccountException extends IzyException {
  constructor(message) {
    super(message, HttpStatus.NOT_ACCEPTABLE)
  }
}

export class IzyNotUpdateFeaturesOnProfileException extends IzyException {
  constructor(message) {
    super(message, HttpStatus.NOT_ACCEPTABLE)
  }
}
