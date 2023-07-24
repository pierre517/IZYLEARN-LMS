import { env } from "process"

export const environment = {
  production: false,
  datasPath: env.datasPath,
  guardAuthBaseUrl: env.guardURL,
  appBaseURL: env.appURL,
  cors: ['http://localhost:6699', 'http://localhost:8888','http://localhost:4488','http://localhost:7003'],
}
