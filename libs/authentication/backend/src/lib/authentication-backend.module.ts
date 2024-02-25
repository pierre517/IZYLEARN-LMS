import { ApiAuthConfigService } from '@izylearn/backend/api-auth'
import { PersistenceService } from '@izylearn/backend/shared'
import { AbstractLoggedUser, AbstractUser } from '@izylearn/shared/models'
import { HttpModule } from '@nestjs/axios'
import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt/dist/jwt.module'
import { AccountsClientService } from '../accounts/accounts-client/accounts-client.service'
import { AccountsController } from '../accounts/accounts/accounts.controller'
import { AuthenticationController } from '../authentication/authentication.controller'
import { LoginMiddleware } from '../middlewares/login.middleware'
import { PasswordMiddleware } from '../middlewares/password.middleware'
import { PasswordController } from '../password/password.controller'
import { PasswordService } from '../password/password.service'
import { UsersRepositoryService } from './users-repository.service'

@Module({
  imports: [JwtModule.register({}), HttpModule],
  controllers: [
    AuthenticationController,
    AccountsController,
    PasswordController,
  ],
  providers: [
    ApiAuthConfigService,
    {
      provide: 'USER_REPOSITORY',
      useValue: new PersistenceService<AbstractUser>('users'),
    },
    {
      provide: 'LOGGED_REPOSITORY',
      useValue: new PersistenceService<AbstractLoggedUser>('logged'),
    },
    UsersRepositoryService,
    PasswordService,
    AccountsClientService,
  ],
  exports: [],
})
export class AuthenticationBackendModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoginMiddleware)
      .exclude('login', 'check')
      .forRoutes(AuthenticationController)
    consumer
      .apply(PasswordMiddleware)
      .exclude('renew-password')
      .forRoutes(PasswordController)
  }
}
