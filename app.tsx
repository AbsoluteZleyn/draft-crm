import React, { useState as use } from "react";
import { createRoot } from "react-dom/client";
import { steps, stages, move, totals, amount, csv } from "./workflow";
const bloom = false;
function save(s, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([s], { type: "text/plain;charset=utf-8" }),
  );
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 8000);
}
const price = (n) => Number(n).toLocaleString("ru-RU");
const base = [
  ["Кухня • Дуб", 3, 68000, 18000, 0],
  ["Гардеробная", 5, 32000, 15000, 1],
  ["Кухня • Графит", 4, 75000, 22000, 2],
  ["Стеллаж", 2, 34000, 6500, 3],
].map(([name, qty, rate, extra, stage], id) => ({
  name,
  qty,
  rate,
  extra,
  stage,
  id,
}));
function CRM() {
  const [rows, update] = use(() => {
      try {
        return JSON.parse(localStorage.getItem("az-demo-crm-v1")) || base;
      } catch {
        return base;
      }
    }),
    [draft, set] = use(rows[0]),
    [status, note] = use("");
  const rub = (n) => price(n) + " ₽";
  function commit(next) {
    update(next);
    try {
      localStorage.setItem("az-demo-crm-v1", JSON.stringify(next));
      note("Сохранено в браузере");
    } catch {
      note("Сохранено до перезагрузки");
    }
  }
  return (
    <>
      <div className="headline">
        <div>
          <small>Демо CRM / Мебельная мастерская</small>
          <h1>Заказы и сметы</h1>
        </div>
        <div>
          <button
            onClick={() => {
              set({
                name: "",
                qty: 1,
                rate: 5000,
                extra: 0,
                id: Date.now(),
                stage: 0,
              });
              note("Заполните новую заявку ниже");
              document.querySelector("form")?.scrollIntoView();
            }}
          >
            Новая заявка
          </button>{" "}
          <button className="alt" onClick={() => save(csv(rows), "orders.csv")}>
            Экспорт CSV
          </button>
        </div>
      </div>
      <div className="board">
        {steps.map((s, i) => (
          <div key={s}>
            <b>
              {s} · {rows.filter((r) => r.stage === i).length}
            </b>
            <h2>{rub(totals(rows)[i])}</h2>
            {rows
              .filter((r) => r.stage === i)
              .map((r) => (
                <button
                  key={r.id}
                  aria-pressed={draft.id === r.id}
                  onClick={() => {
                    set(r);
                    note("");
                    if (innerWidth < 780)
                      document.querySelector("form").scrollIntoView();
                  }}
                >
                  {r.name}
                  <span>{rub(amount(r))}</span>
                </button>
              ))}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!draft.name.trim()) return note("Укажите название");
          commit([...rows.filter((r) => r.id !== draft.id), draft]);
        }}
      >
        <h2>Смета заказа</h2>
        <p>
          Выберите карточку, измените параметры или этап и сохраните. Суммы в
          колонках пересчитаются.
        </p>
        <div className="inputs">
          <label>
            Название
            <input
              required
              maxLength={60}
              value={draft.name}
              onChange={(e) => set({ ...draft, name: e.target.value })}
            />
          </label>
          {["qty", "rate", "extra"].map((k, i) => (
            <label key={k}>
              {["Количество", "Цена за единицу, ₽", "Доплаты, ₽"][i]}
              <input
                required
                type="number"
                min={i === 2 ? 0 : 1}
                max={i === 0 ? 9999 : 99999999}
                value={draft[k]}
                onChange={(e) =>
                  set({
                    ...draft,
                    [k]: e.target.value === "" ? "" : +e.target.value,
                  })
                }
              />
            </label>
          ))}
          <label>
            Этап
            <select
              value={draft.stage}
              onChange={(e) => set({ ...draft, stage: +e.target.value })}
            >
              {steps.map((s, i) => (
                <option key={i} value={i}>
                  {s}
                </option>
              ))}
            </select>
          </label>
        </div>
        <h2>Итого {rub(amount(draft))}</h2>
        <button>Сохранить заказ</button>{" "}
        <button
          type="button"
          className="alt"
          onClick={() => {
            if (
              confirm("Вернуть примеры и заменить изменения в этой демоверсии?")
            ) {
              commit(base);
              set(base[0]);
            }
          }}
        >
          Сбросить демо
        </button>
        <p role="status">{status}</p>
      </form>
      <p>
        Хранение на этом устройстве. Используйте вымышленные данные.
        Экспортируются сохранённые заказы.
      </p>
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <main className={bloom ? "bloom" : "crm"}>
    <header>
      <b>{bloom ? "Bloom." : "Draft CRM"}</b>
      <a href="#root">Наверх</a>
    </header>
    <CRM />
  </main>,
);
