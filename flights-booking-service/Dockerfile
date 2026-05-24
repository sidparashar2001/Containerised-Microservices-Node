FROM node

WORKDIR /developer/nodejs/booing-service

COPY . .

RUN npm ci

CMD ["npm", "run", "dev"]