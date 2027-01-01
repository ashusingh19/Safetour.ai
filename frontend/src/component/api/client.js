import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Android emulatorn ke liye ye use karna hai 
// http://10.0.2.2:5000/api

// Physical device ke liye laptop ip dono same wifi se connect ho
// http://YOUR_PC_LAN_IP:5000/api

export const BASE_URL = "http://10.197.5.31:5000/api";

const client = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

client.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const authAPI = {
  login: (email, password) =>
    client.post("/auth/login", {
      email,
      password,
    }),

  signup: (name, email, password) =>
    client.post("/auth/signup", {
      name,
      email,
      password,
    }),

  me: () =>
    client.get("/auth/me"),
};

export const tripAPI = {
  planWithAI: (payload) =>
    client.post("/trips/plan-ai", payload),

  list: () =>
    client.get("/trips"),

  getById: (id) =>
    client.get(`/trips/${id}`),
};

export const safetyAPI = {
  sos: (payload) =>
    client.post("/safety/sos", payload),

  reportHighRisk: (payload) =>
    client.post("/safety/report", payload),

  alerts: () =>
    client.get("/safety/alerts"),

  askAssistant: (message, history) =>
    client.post("/safety/assistant", {
      message,
      history,
    }),
};
export const weatherAPI = {
  getWeather: (city) =>
    api.get("/weather", {
      params: {
        city,
      },
    }),
};

export default client;