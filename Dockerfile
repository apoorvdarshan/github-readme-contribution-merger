FROM node:24-alpine AS build
WORKDIR /app
COPY package.json package-lock.json tsconfig.json tsconfig.node.json ./
RUN npm ci --ignore-scripts
COPY api api
COPY src src
COPY node node
COPY public public
RUN npm run build:node

FROM node:24-alpine
WORKDIR /app
COPY --from=build /app/dist dist
COPY package.json LICENSE ./
ENV NODE_ENV=production HOST=0.0.0.0 PORT=8080
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s CMD ["node", "-e", "fetch('http://127.0.0.1:' + process.env.PORT).then((r) => process.exit(r.ok ? 0 : 1), () => process.exit(1))"]
ENTRYPOINT ["node", "dist/node/cli.js"]
CMD ["serve"]
