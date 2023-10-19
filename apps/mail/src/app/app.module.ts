import { Module } from '@nestjs/common'

import { MailBackendMailModule } from '@izylearn/mail/backend/mail'
import { AppController } from './app.controller'
import { AppService } from './app.service'

@Module({
  imports: [MailBackendMailModule],
  controllers: [AppController],
  providers: [
    AppService,
  ],
})
export class AppModule {}
