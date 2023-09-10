import { env } from 'process'

export const environment = {
  production: false,
  datasPath: env.datasPath,

  baseURL: env.apiCandidacyURL,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  apiAccount: env.apiAccountURL, //le temps des test puis transferer dans le fichier static dedié
  apiAuth: env.apiAuthURL,
  apiMail: env.apiMailURL,
}
