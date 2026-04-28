FROM node:20-alpine
WORKDIR /src/app
COPY . . 
RUN npm install
EXPOSE 3000
CMD ["npm", "run", "dev"]


