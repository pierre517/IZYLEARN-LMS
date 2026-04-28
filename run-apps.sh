#!/bin/bash

yarn concurrently \
"nx run api-accounts:build --configuration=development" \
"nx run api-auth:build --configuration=development" \

yarn concurrently \
"nx run-many --output-style=dynamic --target=serve --projects=izylearn --configuration=development --watch" \
"node ~/docs/izylearn/dist/apps/api-accounts/main.js" \
"node ~/docs/izylearn/dist/apps/api-auth/main.js" \
