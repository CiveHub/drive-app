FROM node:22-alpine AS builder
WORKDIR /app
ARG VITE_GATEWAY_URL=https://api.civehub.com
ARG VITE_LANDING_URL=https://civehub.com
ENV VITE_GATEWAY_URL=$VITE_GATEWAY_URL
ENV VITE_LANDING_URL=$VITE_LANDING_URL
COPY package.json package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
