"use client";

import { FormEvent, useState } from "react";
import { api } from "../lib/api";

type OrderFormState = {
  side: "buy" | "sell";
  orderType: "limit" | "market";
  price: string;
  quantity: string;
};

export default function OrderForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [formState, setFormState] = useState<OrderFormState>({
    side: "buy",
    orderType: "limit",
    price: "",
    quantity: "",
  });

  const totalOrderValue =
    (Number(formState.price) || 0) * (Number(formState.quantity) || 0);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await api.post("/market/order", {
        side: formState.side,
        price: formState.price,
        quantity: formState.quantity,
      });

      if (result.status < 200 || result.status >= 300) return;

      setFormState((prevState) => ({ ...prevState, price: "", quantity: "" }));
    } catch (error) {
      setError("Something went wrong in posting order");
      console.error(
        error instanceof Error
          ? error.message
          : `Something went wrong in handleSubmit in orderForm -- ${error}`,
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        {error && <p>Error in OrderForm {error}</p>}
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
        </label>

        <p>Total: {totalOrderValue} USD</p>
        <button type="submit" disabled={loading}>
          {loading
            ? "Placing Order..."
            : formState.side === "buy"
              ? "Buy BTC"
              : "Sell BTC"}
        </button>
      </form>
    </>
  );
}
