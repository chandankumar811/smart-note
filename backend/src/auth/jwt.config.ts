export const jwtConfig = {
  secret: process.env.JWT_SECRET!,
  expiresIn: "15m",
};

export const jwtAccessConfig = {
  secret: process.env.JWT_SECRET,
  expiresIn: process.env.JWT_ACCESS_EXPIRES || "15m",
};

export const jwtRefreshConfig = {
  secret: process.env.JWT_REFRESH_SECRET!,
  expiresIn: process.env.JWT_REFRESH_EXPIRES || '7d',
};