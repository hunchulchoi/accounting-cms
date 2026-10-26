# Build stage
FROM node:22.23.4-alpine AS build
RUN apk update && apk add --no-cache build-base gcc autoconf automake libtool zlib-dev libpng-dev git > /dev/null 2>&1
ARG NODE_ENV=production
ENV NODE_ENV=${NODE_ENV}
WORKDIR /opt/app
COPY package.json package-lock.json ./
RUN SHARP_IGNORE_GLOBAL_LIBVIPS=1 npm ci --include=dev --no-audit --no-fund
COPY . .
RUN npm run build && npm prune --omit=dev --no-audit --no-fund

# Runtime stage — targeted copies (no whole-tree chown/copy)
FROM node:22.23.4-alpine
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
