import { env } from "process"

export const environment = {
  production: false,
  baseURL: 'http://localhost:7002/api/',
  authBaseURL: 'http://localhost:8888/api/',
  guardAuthBaseUrl: 'http://localhost:8888/api/',
  appBaseURL: 'http://localhost:6699/',
  apiAccount:'http://localhost:7000/api/', //le temps des test puis transferer dans le fichier static dedié
  apiAuth: 'http://localhost:8888/api/',
  apiMail: 'http://localhost:7003/api/',
  cors: ['http://localhost:6699', 'http://localhost:8888','http//localhost:4488'],
  // datasPath: '/home/tunui/stage/project/datas/',
  datasPath: env["datapath"],
}
