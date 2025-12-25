import api from "./api";
import { clearAccessToken, getAccessToken, setAccessToken } from "./token";

export const register = async (data: {
  fullname: string;
  email: string;
  password: string;
}) => {
  // console.log(data)
  const res = await api.post("/users/register", data);
  return res.data;
};

export const verifyEmail = async (data: { token: string }) => {
  // console.log("Token in auth.ts", data)
  const res = await api.post("/users/verify-email", data);
  return res;
};

export const login = async (data: { email: string; password: string }) => {
  const res = await api.post("/auth/login", data);
  setAccessToken(res.data.accessToken);

  console.log("Token after login:", getAccessToken());
  return res.data;
};

export const logout = async () => {
  clearAccessToken();
  await api.post("/auth/logout");
};

export const getMe = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};
