
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

RUN npm install --omit=dev

COPY --chown=node:node Server.js db.js ./

EXPOSE 5000

USER node

CMD ["node", "Server.js"]
