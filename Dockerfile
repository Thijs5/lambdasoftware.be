FROM node:24-slim
WORKDIR /app
RUN chown node:node /app
USER node
COPY --chown=node:node package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
CMD ["npm", "run", "dev:astro", "--", "--host", "0.0.0.0"]
