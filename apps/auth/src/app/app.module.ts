import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'

import { AppController } from './app.controller'
import { AppService } from './app.service'

import { JwtModule } from '@nestjs/jwt/dist/jwt.module'
import { AuthClientAccountsService } from './auth-client-accounts/auth-client-accounts.service'
import { IsAppFirstTimeMiddleware } from './is-app-first-time.middleware'

import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [JwtModule.register({}), HttpModule],
  controllers: [AppController],
  providers: [AppService, AuthClientAccountsService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(IsAppFirstTimeMiddleware)

      .exclude('firstLaunch')
      .forRoutes(AppController)
  }
}
