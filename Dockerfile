# --- Build Stage ---
FROM node:20-alpine AS build

# Создаём non-root пользователя
RUN addgroup -g 1001 -S app && adduser -S app -G app -u 1001

WORKDIR /app

# Копируем package.json и yarn.lock для кеша зависимостей
COPY package.json ./

RUN yarn install --immutable

COPY . .

RUN yarn build

# --- Production Stage ---
FROM node:20-alpine AS runtime

# Такой же non-root пользователь
RUN addgroup -g 1001 -S app && adduser -S app -G app -u 1001

WORKDIR /app

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json /app/yarn.lock ./
COPY --from=build /app/next.config.ts ./next.config.ts

RUN mkdir -p /app/.next/cache/images \
        && chown -R app:app /app

USER app

EXPOSE 3000

ENTRYPOINT ["yarn"]
CMD ["start"]