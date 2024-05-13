import { Environment } from '@izylearn/backend/shared'
import { config } from 'dotenv'
import { env } from 'process'
import crypto = require('crypto')

config({
  path: '~/izylearn/.env',
})

export interface TokenConfig {
  name: TokenName
  secret: string
}
declare type TokenName = 'LOGIN' | 'PASSWORD' | 'MAIL'
export const environment = {
  production: false,
  authBaseURL: env.apiAuthURL,
  accountBaseURL: env.apiAccountURL,
  candidacyBaseURL: env.apiCandidacyURL,
  trainingBaseURL: env.apiTrainingURL,
  mailBaseURL: env.apiMailURL,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: [env.appURL, env.apiAuthURL, env.apiCandidacyURL, env.webURL],
  datasPath: env.datasPath,

  tokens: [
    {
      name: 'LOGIN',
      secret: crypto
        .createHash('sha256')
        .update('Only For Something')
        .digest('hex'),
    },
    {
      name: 'PASSWORD',
      secret: crypto
        .createHash('sha256')
        .update('Only For Password')
        .digest('hex'),
    },
    {
      name: 'MAIL',
      secret: crypto
        .createHash('sha256')
        .update('Only For Mailing')
        .digest('hex'),
    },
  ] as TokenConfig[],
} as Environment & { tokens: TokenConfig[] }
