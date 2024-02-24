import { env } from 'process'
import crypto = require('crypto')
export interface TokenConfig {
  name: TokenName
  secret: string
}
declare type TokenName = 'LOGIN' | 'PASSWORD' | 'MAIL'
export const environment = {
  production: false,
  baseURL: env.apiAccountURL,
  authBaseURL: env.apiAuthURL,
  guardAuthBaseUrl: env.guardURL,
  apiAccountURL: env.apiAccountURL,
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
}
