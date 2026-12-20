#Node.js version is 20. Alpine - lightweight version of linux.
# 1)Build Frontend --
FROM node:20-alpine AS frontend

#setting the working folder in the container
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# 2) Server
FROM node:20-alpine
WORKDIR /app
#just copy your package.json and package-lock.json.  ./ - means copying inside your current working folder(directory)
COPY package*.json ./
#ci - clean install. everywhere(ur comp, in Docker, on server) the same version of packets. --only=production installs only critical and needed dependencies, excluding devDependencies.
RUN npm ci --only=production


COPY src ./src
COPY --from=frontend /app/frontend/dist ./frontend/dist

CMD ["node", "src/index.js"]
