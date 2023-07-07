import { env } from "process"

export const environment = {
  production: false,
  authURL: env.apiAuthURL,
  guardURL: env.guardURL,
  datasPath: env.datasPath,
  candidacyURL: env.apiCandidacyURL,
  accountURL: env.apiAccountURL,
  trainingURL: env.apiTrainingURL,
  appURL: env.appURL,
  webURL: env.webURL
}
