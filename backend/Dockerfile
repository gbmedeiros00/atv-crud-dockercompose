FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install

COPY . .

# Expõe a porta que o seu servidor usa
EXPOSE 3333

# Comando para rodar em modo dev (usando o tsx que você já tem)
CMD ["npm", "run", "dev"]