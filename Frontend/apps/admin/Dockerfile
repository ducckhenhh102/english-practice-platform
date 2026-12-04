FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
COPY packages/ui/package.json packages/ui/
COPY apps/admin/package.json apps/admin/
RUN npm install --workspace=@ep/admin --workspace=@ep/ui
COPY packages/ui packages/ui
COPY apps/admin apps/admin
RUN npm run build -w apps/admin

FROM nginx:1.27-alpine
COPY --from=build /app/apps/admin/dist /usr/share/nginx/html
COPY apps/admin/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
