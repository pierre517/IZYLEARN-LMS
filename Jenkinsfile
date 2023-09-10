pipeline {
  agent any
  tools {
    nodejs 'node'
  }

  stages{
    stage('PREPARATION') {
        steps {
          httpRequest(url: 'https://discord.com/api/webhooks/1088335356174274590/pycXewOEOOqrjLKe_reEL_WfWRL_u1e6PQTjle20mHpFrMHNdE1WuPOTwhCQYTiJTzgJ', acceptType: 'NOT_SET', contentType: 'APPLICATION_JSON', httpMode: 'POST', quiet: true, ignoreSslErrors: true, requestBody: '{"embeds":[{"title":"IZYLEARN DEPLOYMENT","color":16748800,"description":"prepare deployment","author":{"name":"Jenkins"}}]}')
          sh 'yarn install'
          sh 'yarn add npx'
        }
      }
      stage('CLEAN DOCKER') {
        parallel{
          stage('CLEAN CANDIDACY'){
            steps {
              sh 'docker stop izy-api-candidacy || true'
              sh 'docker rm izy-api-candidacy || true'
              sh 'docker rmi izy-api-candidacy:latest || true'
            }
          }
          stage('CLEAN MAIL'){
            steps {
              sh 'docker stop izy-api-mail || true'
              sh 'docker rm izy-api-mail || true'
              sh 'docker rmi izy-api-mail:latest || true'
            }
          }
          stage('CLEAN API-TRAINING'){
            steps {
              sh 'docker stop izy-api-training || true'
              sh 'docker rm izy-api-training || true'
              sh 'docker rmi izy-api-training:latest || true'
            }
          }
          stage('CLEAN API-ACCOUNTS'){
            steps {
              sh 'docker stop izy-api-accounts || true'
              sh 'docker rm izy-api-accounts || true'
              sh 'docker rmi izy-api-accounts:latest || true'
            }
          }
          stage('CLEAN API-AUTH'){
            steps {
              sh 'docker stop izy-auth || true'
              sh 'docker rm izy-auth || true'
              sh 'docker rmi izy-auth:latest || true'
            }
          }
          stage('CLEAN APP'){
            steps {
              sh 'docker stop izy-application || true'
              sh 'docker rm izy-application || true'
              sh 'docker rmi izy-application:latest || true'
            }
          }
          stage('CLEAN WEBSITE'){
            steps {
              sh 'docker stop izy-website || true'
              sh 'docker rm izy-website || true'
              sh 'docker rmi izy-website:latest || true'
            }
          }
        }
      }

      stage('BUILD') {
        steps {
          sh 'yarn nx run-many --skip-nx-cache --target=build --projects=api-accounts,auth,izylearn,website,api-training,api-candidacy,mail --configuration=production'
        }
      }

      stage('DEPLOY') {
        stages{
          stage("APPLICATIONS FRONT"){
            parallel{
              stage('DEPLOY APPLICATION'){
                steps {
                  sh 'docker build -t izy-application -f apps/izylearn/dockerfile .'
                  sh 'docker run -dti -p 3366:80 --name  izy-application izy-application'
                }
              }
              stage('DEPLOY WEBSITE'){
                steps {
                  sh 'docker build -t izy-website -f apps/website/dockerfile .'
                  sh 'docker run -dti -p 3355:80 --name  izy-website izy-website'
                }
              }
            }
          }
          stage('APIs'){
            parallel{
              stage('DEPLOY API-ACCOUNTS'){
                steps {
                  sh 'docker build -t izy-api-accounts -f apps/api-accounts/dockerfile .'
                  sh 'docker run -dti -p 7000:7000 -v api-datas:/root/datas -v node_modules:/root/node_modules --name  izy-api-accounts izy-api-accounts'
                }
              }
              stage('DEPLOY API-TRAINING'){
                steps {
                  sh 'docker build -t izy-api-training --no-cache -f apps/api-training/dockerfile .'
                  sh 'docker run -dti -p 7001:7001 -v api-datas:/root/datas -v node_modules:/root/node_modules --name  izy-api-training izy-api-training'
                }
              }
            }
          }
          stage('APIs-2'){
            parallel{
              stage('DEPLOY API-AUTH'){
                steps {
                  sh 'docker build -t izy-auth -f apps/auth/dockerfile .'
                  sh 'docker run -dti -p 8888:8888 -v api-datas:/root/datas -v node_modules:/root/node_modules --name  izy-auth izy-auth'
                }
              }
              stage('DEPLOY API-CANDIDACY'){
                steps {
                  sh 'docker build -t izy-api-candidacy --no-cache -f apps/api-candidacy/dockerfile .'
                  sh 'docker run -dti -p 7002:7002 -v api-datas:/root/datas -v node_modules:/root/node_modules --name  izy-api-candidacy izy-api-candidacy'
                }
              }
            }
          }
          stage('EXTRAS'){
            parallel{
              stage('DEPLOY API-MAIL'){
                steps {
                  sh 'docker build -t izy-api-mail -f apps/mail/dockerfile .'
                  sh 'docker run -dti -p 7003:7003 -v api-datas:/root/datas -v node_modules:/root/node_modules --name  izy-api-mail izy-api-mail'
                }
              }
            }
          }
        }

      }

      stage('CLEAN'){
        steps {
          sh 'docker rmi $(docker images -f dangling=true -q) || true'
          httpRequest(url: 'https://discord.com/api/webhooks/1088335356174274590/pycXewOEOOqrjLKe_reEL_WfWRL_u1e6PQTjle20mHpFrMHNdE1WuPOTwhCQYTiJTzgJ', acceptType: 'NOT_SET', contentType: 'APPLICATION_JSON', httpMode: 'POST', quiet: true, ignoreSslErrors: true, requestBody: '{"embeds":[{"title":"IZYLEARN SUCCESS","color":65280,"description":"deployment success","author":{"name":"Jenkins"}}]}')
        }
      }
  }
}
