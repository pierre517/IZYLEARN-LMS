import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'

import { JwtModule } from '@nestjs/jwt/dist/jwt.module'

import { AuthenticationBackendModule } from '@izylearn/authentication/backend'
import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [JwtModule.register({}), HttpModule, AuthenticationBackendModule],
  controllers: [],
  providers: [],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    console.log('')

    // consumer
    //   .apply(IsAppFirstTimeMiddleware)

    //   .exclude('firstLaunch')
    //   .forRoutes(AppController)
  }
}
