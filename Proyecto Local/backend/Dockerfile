FROM node:20-alpine

WORKDIR /app

# Dependencias de producción (imagen ligera <= 384 MB RAM en ejecución)
COPY package*.json ./
RUN npm install --omit=dev && npm cache clean --force

COPY src ./src

# Directorio privado para almacenamiento de PDFs fuera de la BD (RN-09 / ADR-02)
RUN mkdir -p /var/lib/inmobiliaria/pdfs && chown -R node:node /app /var/lib/inmobiliaria/pdfs

USER node
EXPOSE 3000

CMD ["node", "src/server.js"]
