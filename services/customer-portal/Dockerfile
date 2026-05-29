FROM node:20-slim
WORKDIR /app
COPY package.json pnpm-workspace.yaml ./
COPY lib/ts-common ./lib/ts-common
COPY generated/openapi ./generated/openapi
COPY services/customer-portal ./services/customer-portal
RUN corepack enable && pnpm install --filter @acme/customer-portal...
WORKDIR /app/services/customer-portal
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
