import { Module } from '@nestjs/common'
import { IzyEnglishException } from '../exception/izy-english-exception'
import { IzyException } from '../exception/izy-exception'
import { IzyForbiddenException } from '../exception/izy-forbidden-exception'
import { IzyIncorrectDataException } from '../exception/izy-incorrect-data-exception'
import { IzyNotCreateException } from '../exception/izy-not-create-exception'
import { IzyNotDeleteException } from '../exception/izy-not-delete-exception'
import { IzyNotFoundException } from '../exception/izy-not-found-exception'
import { IzyNotUpdateException } from '../exception/izy-not-update-exception'
import { IzyUnauthorizedException } from '../exception/izy-unauthorized-exception'

@Module({
  controllers: [],
  providers: [
    IzyException,
    IzyEnglishException,
    IzyForbiddenException,
    IzyIncorrectDataException,
    IzyNotCreateException,
    IzyNotDeleteException,
    IzyNotFoundException,
    IzyNotUpdateException,
    IzyUnauthorizedException,
  ],
  exports: [],
})
export class IzyExceptionModule {}
