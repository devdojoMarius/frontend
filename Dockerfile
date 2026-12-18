FROM docker.io/node:24-alpine AS builder

LABEL authors="DevDojo Team" \
      project="DevDojo" \
      service="vite-react-builder"

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN mv .env.example .env
RUN npm run build:ci

FROM docker.io/nginx:stable-alpine

RUN apk add --no-cache gettext

LABEL authors="DevDojo Team" \
      project="DevDojo" \
      service="vite-react-prod"

#RUN addgroup -g 1001 appgroup && \
#    adduser -D -G appgroup -u 1000 appuser && \
#    mkdir -p /var/cache/nginx && chown -R appuser:appgroup /var/cache/nginx

COPY --from=builder /app/dist /usr/share/nginx/html

# RUN chown -R appuser:appgroup /usr/share/nginx/html

# USER appuser

RUN mv /usr/share/nginx/html/index.html /usr/share/nginx/html/index.html.template
COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 80


ENTRYPOINT ["/entrypoint.sh"]
