import { config } from 'dotenv'

config({
  path: '~/izylearn/.env',
})

export interface TokenConfig {
  name: TokenName
  secret: string
}
declare type TokenName = 'LOGIN' | 'PASSWORD' | 'MAIL'
export const environment = {
  production: true,
  baseURL: 'https://api.izylearn.online/accounts',
  authBaseURL: 'https://auth.izylearn.online',
  guardAuthBaseUrl: 'http://172.17.0.1:8888',
  appBaseURL: 'https://application.izylearn.online',
  cors: [
    'http://172.17.0.1:8888',
    'https://application.izylearn.online',
    'http://172.17.0.1:7002',
  ],
  datasPath: '/root/datas/',
}
