import { env } from "process"

export const environment = {
  production: false,
  baseURL: env.apiAuthURL,
  apiAccountsBaseURL: env.apiAccountURL,
  appBaseURL: env.appURL,
  cors: [
    'http://localhost:6699',
    'http://localhost:7000',
    'http://localhost:7001',
    'http://localhost:7002',
  ],
  datasPath: env.datasPath,
}
