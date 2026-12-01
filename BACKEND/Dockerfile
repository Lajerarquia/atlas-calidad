FROM node:22-alpine

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm ci --omit=dev && npm cache clean --force

# Copiar código de la aplicación
COPY src/ ./src/

# Crear directorio para uploads si no existe
RUN mkdir -p uploads/contracts && chown node:node uploads uploads/contracts

USER node

# Exponer puerto
EXPOSE 4000

# Comando para iniciar la aplicación
CMD ["node", "src/app.js"]

