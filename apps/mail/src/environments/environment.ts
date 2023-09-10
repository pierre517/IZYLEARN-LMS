import { env } from 'process'

export const environment = {
  production: false,
  datasPath: env.datasPath,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: [env.apiCandidacyURL],
}
