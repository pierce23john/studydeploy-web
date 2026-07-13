FROM node:22.14.0-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist/study-deploy-web/browser /usr/share/nginx/html
RUN printf '#!/bin/sh\nset -eu\n: "${API_BASE_URL:=http://localhost:5070}"\ncat > /usr/share/nginx/html/assets/env.template.js <<EOF\nwindow.__env = {\n  API_BASE_URL: "${API_BASE_URL}"\n};\nEOF\n' > /docker-entrypoint.d/40-runtime-env.sh \
	&& chmod +x /docker-entrypoint.d/40-runtime-env.sh
EXPOSE 80
