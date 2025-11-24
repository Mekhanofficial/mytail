const KEY = "isLoggedIn";

export const loginUser = () => {
    localStorage.setItem(KEY, "true")
}
export const logoutUser = () => {
    localStorage.removeItem(KEY)
}
export const checkAuthStatus = () => {
    return localStorage.getItem(KEY) === "true";
}

