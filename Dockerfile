# Base Image
FROM node:20.17.0-alpine3.19

# Setting the current directory inside docker image
WORKDIR /home/app

COPY package*.json .
RUN npm install

COPY index.js index.js

EXPOSE 3000

# automatically run this command
CMD ["npm", "run", "start"]