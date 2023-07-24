import { MailerModule } from '@nestjs-modules/mailer'
import { Module } from '@nestjs/common'
import { ApiMailController } from '../api-mail/api-mail.controller'
import { MailRepositoryService } from '../mail-repository/mail-repository.service'

@Module({
  imports: [
    MailerModule.forRootAsync({
      useFactory: () => ({
        transport: 'smtps://contact@izylearn.online:Gd1siaF&GE+iakK:8=(A+t&wW@smtp.ionos.fr',
        defaults: {
          from: 'contact@izylearn.online',
        },
        template: {
          dir: __dirname + '/templates',
          options: {
            strict: true,
          },
        },
      }),
    }),
  ],
  controllers: [ApiMailController],
  providers: [MailRepositoryService],
  exports: [],
})
export class MailBackendMailModule {}
