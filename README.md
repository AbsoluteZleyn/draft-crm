# Draft CRM | Orders and quotes for workshops

[Live demo / Открыть демо](https://velar-trio-lab.vshu2025.chatgpt.site/crm/)



A workshop needs to track which orders made it to contract and at what value.

**Try it**  Edit the quantity, move the order to Договор (contract), save and export the updated totals as CSV.

**Scope**  Single-user local storage. 

**Built with**  React · TypeScript · React · TypeScript · CSV

## Run locally

Node.js 24 and Python 3.11+. The demo uses Russian UI and fictional data.

```sh
npm ci
npm run build
npm test
python -m http.server 8080 --directory dist
```

Open http://localhost:8080. Publish the contents of dist on a static host. Keep private credentials outside the web build.

## Заказы и сметы мастерской

Владелец мастерской хочет видеть, сколько заказов дошло до договора и на какую сумму.

Откройте заказ, измените количество, выберите этап «Договор» и сохраните. Проверьте сумму в колонке и выгрузите CSV.

Хранение в браузере одного пользователя. Данные демонстрационные. Для локального запуска выполните команды выше.
