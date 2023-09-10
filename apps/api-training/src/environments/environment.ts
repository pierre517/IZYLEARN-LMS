import { env } from 'process'

export const environment = {
  production: false,
  cors: [env.appURL, env.apiAuthURL, env.webURL, env.apiCandidacyURL],
}
