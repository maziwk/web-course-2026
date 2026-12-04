# Zen-Money: сервер

Express + better-sqlite3 + cors, порт 3001.

## Установка и запуск

```
npm install
npm start
```

База `database.sqlite` создаётся автоматически рядом с `server.js` при первом запуске.

## Структура

- `server.js` — запуск; `app.js` — сборка приложения (`express.json()`, `cors()`, роуты, обработка 404 и ошибок)
- `db.js` — подключение, создание таблиц, стартовые категории
- `repositories/` — SQL-запросы (в том числе `WHERE` для фильтров)
- `routes/` — обработчики роутов
- `validation.js` — серверная валидация

## Роуты

| Метод | Роут | Статусы |
|---|---|---|
| GET | `/categories` | 200 |
| POST | `/categories` | 201, 400 |
| GET | `/transactions?category_id=&type=&from=&to=` | 200, 400 |
| POST | `/transactions` | 201, 400 |
| PUT | `/transactions/:id` | 200, 400, 404 |
| DELETE | `/transactions/:id` | 200, 400, 404 |

Любая непредвиденная ошибка — `500` с телом `{ "error": "..." }`.

## Проверка роутов через curl

```
curl http://localhost:3001/categories
curl -X POST http://localhost:3001/categories -H "Content-Type: application/json" -d '{"name":"Кафе","type":"expense"}'
curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":250.5,"category_id":1,"date":"2026-01-10","comment":"обед"}'
curl "http://localhost:3001/transactions?type=expense&from=2026-01-01&to=2026-01-31"
curl -X PUT http://localhost:3001/transactions/1 -H "Content-Type: application/json" -d '{"amount":300,"category_id":1,"date":"2026-01-10","comment":"обед и кофе"}'
curl -X DELETE http://localhost:3001/transactions/1
curl -X DELETE http://localhost:3001/transactions/999
curl -X POST http://localhost:3001/transactions -H "Content-Type: application/json" -d '{"amount":-5,"category_id":1,"date":"2026-01-10"}'
```

Последние две команды возвращают `404` и `400` с телом `{ "error": "..." }`.

В Windows PowerShell вместо `curl` используйте `curl.exe`, а в JSON экранируйте кавычки; проще проверять в Thunder Client.
