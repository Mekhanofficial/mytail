const KEY = "userData";

export const registerUser = (payload) => {
  const existing = JSON.parse(localStorage.getItem(KEY));

  if (existing && existing.email === payload.email) {
    return false; // email already exists
  }

  localStorage.setItem(KEY, JSON.stringify(payload));
  return true;
};

export const loginUser = (email, password) => {
  const user = JSON.parse(localStorage.getItem(KEY));

  if (!user) return false;

  return user.email === email && user.password === password;
};

export const logoutUser = () => {
  // keep user data but remove login flag
  localStorage.setItem("isLoggedIn", "false");
};

export const checkAuthStatus = () => {
  return localStorage.getItem("isLoggedIn") === "true";
};
