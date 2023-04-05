import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { AuthClientService } from '../auth/auth-client/auth-client.service'
import { AuthController } from '../auth/auth/auth.controller'
import { LoginSelectorController } from '../login-selector/login-selector.controller'

import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [HttpModule],
  controllers: [AppController, AuthController, LoginSelectorController],
  providers: [AppService, AuthClientService],
})
export class AppModule {}
