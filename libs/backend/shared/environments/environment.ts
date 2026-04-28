import { config } from 'dotenv'
import { resolve } from 'path'
import { env } from 'process'

config({
  path: resolve(env.HOME ?? '/root', 'docs/izylearn/.env'),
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

export interface Environment {
  production: boolean
  authBaseURL: string
  accountBaseURL: string
  candidacyBaseURL: string
  trainingBaseURL: string
  mailBaseURL: string
  guardAuthBaseUrl: string
  appBaseURL: string
  cors: string[]
  datasPath: string
}
