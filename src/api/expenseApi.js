
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const createExpense = (data, requestId) => {
  return API.post("/expenses", data, {
    headers: {
      "Idempotency-Key": requestId,
    },
  });
};

export const getExpenses = (params) => {
  return API.get("/expenses", { params });
};
