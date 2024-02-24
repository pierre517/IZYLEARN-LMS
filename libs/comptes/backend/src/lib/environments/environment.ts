import { env } from 'process'

export const environment = {
  production: false,
  baseURL: env.apiAccountURL,
  authBaseURL: env.apiAuthURL,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: [env.appURL, env.apiAuthURL, env.apiCandidacyURL, env.webURL],
  datasPath: env.datasPath,
}
