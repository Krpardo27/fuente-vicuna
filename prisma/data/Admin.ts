export const adminUser = {
  email: (process.env.ADMIN_EMAIL ?? "admin@fuentevicuna.local").toLowerCase(),
  password: process.env.ADMIN_PASSWORD ?? "Admin12345",
  role: "admin",
};
