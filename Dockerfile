FROM node:current-alpine3.24 AS build

WORKDIR /app
COPY package*.json ./
COPY src ./src
COPY tsconfig.json ./
RUN npm install
RUN npm run build

FROM node:current-alpine3.24 AS runtime

WORKDIR /app
COPY --from=build /app/dist ./dist

ENV NODE_ENV=production
USER node

ENTRYPOINT ["node", "dist/index.js"]
