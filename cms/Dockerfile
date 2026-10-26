# Build stage
FROM node:22.23.4-alpine AS build
RUN apk update && apk add --no-cache build-base gcc autoconf automake libtool zlib-dev libpng-dev vips-dev git > /dev/null 2>&1
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
WORKDIR /opt/app
COPY package.json package-lock.json ./
RUN npm ci --include=dev
COPY . .
RUN npm run build && npm prune --omit=dev

# Runtime stage — targeted copies (no whole-tree chown/copy)
FROM node:22.23.4-alpine
RUN apk add --no-cache vips vips-cpp
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
WORKDIR /opt/app
COPY --from=build /opt/app/node_modules ./node_modules
COPY --from=build /opt/app/dist ./dist
COPY --from=build /opt/app/config ./config
COPY --from=build /opt/app/database ./database
COPY --from=build /opt/app/public ./public
COPY --from=build /opt/app/package.json /opt/app/package-lock.json /opt/app/favicon.png /opt/app/tsconfig.json ./
ENV PATH=/opt/app/node_modules/.bin:$PATH
EXPOSE 1337
CMD ["npm", "run", "start"]
