import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { AppController } from './app/app.controller'
import { AppService } from './app/app.service'
import { AuthClientService } from './auth/auth-client/auth-client.service'
import { AuthController } from './auth/auth/auth.controller'
import { CandidacyController } from './candidacy/candidacy.controller'
import { LoginSelectorController } from './login-selector/login-selector.controller'

@Module({
  imports: [HttpModule],
  controllers: [
    AppController,
    CandidacyController,
    AuthController,
    LoginSelectorController,
  ],
  providers: [AppService, AuthClientService],
  exports: [],
})
export class ComptesBackendModule {}
