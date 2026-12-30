"use client";

import { FormEvent, useState } from "react";

type OrderFormState = {
  side: "buy" | "sell";
  orderType: "limit" | "market";
  price: string;
  quantity: string;
};

export default function OrderForm() {
  const [formState, setFormState] = useState<OrderFormState>({
    side: "buy",
    orderType: "limit",
    price: "",
    quantity: "",
  });

  const totalOrderValue =
    (Number(formState.price) || 0) * (Number(formState.quantity) || 0);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log({ ...formState, total: totalOrderValue });
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <button
          type="button"
          onClick={() => setFormState({ ...formState, side: "buy" })}
        >
          Buy
        </button>
        <button
          type="button"
          onClick={() => setFormState({ ...formState, side: "sell" })}
        >
          Sell
        </button>

        <label>
          <input
            type="radio"
            name="orderType"
            checked={formState.orderType === "limit"}
            onChange={() => setFormState({ ...formState, orderType: "limit" })}
          />
          Limit
        </label>

        <label>
          <input
            type="radio"
            name="orderType"
            checked={formState.orderType === "market"}
            onChange={() =>
              setFormState({ ...formState, orderType: "market", price: "" })
            }
          />
          Market
        </label>

        <label>
          Price
          <input
            type="number"
            name="price"
            value={formState.price}
            onChange={(e) =>
              setFormState({ ...formState, price: e.target.value })
            }
            disabled={formState.orderType === "market"}
          />
          {formState.orderType === "limit" ? "Limit" : "Market"}
        </label>
        <label>
          Quantity
          <input
            type="number"
            name="quantity"
            value={formState.quantity}
            onChange={(e) =>
              setFormState({ ...formState, quantity: e.target.value })
            }
          />
          {formState.orderType === "limit" ? "Limit" : "Market"}
        </label>

        <p>Total: {totalOrderValue} USD</p>
        <button>{formState.side === "buy" ? "Buy BTC" : "Sell BTC"}</button>
      </form>
    </>
  );
}
