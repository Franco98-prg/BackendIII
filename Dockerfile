# 1. Base Image: Usamos la versión Alpine de Node (súper liviana y segura)
FROM node:20-alpine

# 2. Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# 3. Copiamos solo los archivos de dependencias primero (aprovecha la caché de capas de Docker)
COPY package*.json ./

# 4. Instalamos las dependencias
RUN npm install

# 5. Copiamos el resto del código fuente
COPY . .

# 6. Exponemos el puerto que usa nuestra app
EXPOSE 8080

# 7. Comando para iniciar la aplicación
CMD ["npm", "start"]