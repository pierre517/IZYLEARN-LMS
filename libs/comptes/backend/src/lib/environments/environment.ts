import { Environment } from '@izylearn/backend/shared'
import { config } from 'dotenv'
import { env } from 'process'

config({
  path: '~/izylearn/.env',
})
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
} as Environment
