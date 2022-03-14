FROM node:alpine
WORKDIR /usr/share/nginx/html
COPY . /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN yarn install --frozen-lockfile && yarn build
ENV NODE_ENV production
CMD ["yarn", "start"]