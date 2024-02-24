import { env } from 'process'

export const environment = {
  production: false,
  baseURL: env.apiAuthURL,
  apiAccountsBaseURL: env.apiAccountURL,
  appBaseURL: env.appURL,
  cors: [
    env.appURL,
    env.apiAccountURL,
    env.apiTrainingURL,
    env.apiCandidacyURL,
  ],
  datasPath: env.datasPath,
}
