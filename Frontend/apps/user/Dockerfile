FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY packages/ui/package.json packages/ui/
COPY apps/user/package.json apps/user/
RUN npm install --workspace=@ep/user --workspace=@ep/ui
COPY packages/ui packages/ui
COPY apps/user apps/user
RUN npm run build -w apps/user

FROM nginx:1.27-alpine
COPY --from=build /app/apps/user/dist /usr/share/nginx/html
COPY apps/user/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
