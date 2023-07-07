import { env } from "process"

export const environment = {
  production: false,
  baseURL: env.apiCandidacyURL,
  authBaseURL: env.apiAuthURL,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: ['http://localhost:6699', 'http://localhost:8888'],
  datasPath : env.datasPath
}

