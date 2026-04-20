
import axios from "axios";

const API = axios.create({
  baseURL: "https://expense-tracker-api-uni6.onrender.com",
});

export const createExpense = (data, requestId) => {
  return API.post("/expenses", data, {
    headers: {
      "Idempotency-Key": requestId,
    },
  });
};

export const getExpenses = (params = {}) => {
  return API.get("/expenses", {
    params: {
      ...(params.category && { category: params.category }),
      ...(params.sort && { sort: params.sort }),
    },
  });
};

export const getCategories = () => {
  return API.get("/categories");
};
