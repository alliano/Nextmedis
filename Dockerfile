FROM node:20.19.6-alpine3.21
LABEL APP="NextMedis"
WORKDIR /nextmedis
ENV APP_PORT=3000
COPY . .
RUN npm install
EXPOSE ${APP_PORT}
CMD ["npm", "run", "start:prod"]