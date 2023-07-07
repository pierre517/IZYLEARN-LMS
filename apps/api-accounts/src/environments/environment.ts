import { env } from "process"

export const environment = {
  production: false,
  baseURL: env.apiAccountURL,
  authBaseURL: env.apiAuthURL,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: ['http://localhost:6699', 'http://localhost:8888','http://localhost:7002'],
  datasPath: env.datasPath,
}
