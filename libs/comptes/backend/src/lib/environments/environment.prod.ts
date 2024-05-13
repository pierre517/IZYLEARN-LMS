import { Environment } from '@izylearn/backend/shared'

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
} as Environment
