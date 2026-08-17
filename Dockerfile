FROM node:current-alpine3.24 AS build

WORKDIR /app
COPY . .
RUN npm ci
RUN npm run build

FROM node:current-alpine3.24 AS runtime

WORKDIR /app
COPY --from=build /app/dist ./dist

COPY package*.json .
COPY tsconfig.json .
RUN npm ci --omit=dev

ENV NODE_ENV=production
USER node

ENTRYPOINT ["node", "dist/index.js"]
