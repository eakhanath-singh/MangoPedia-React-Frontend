import {
  getUserInformationFromToken,
  isTokenExpired,
} from "../../utility/jwtUtility";
import { createSlice } from "@reduxjs/toolkit";
import { STORAGE_KEYS } from "../../utility/constants";

const getInitialAuthState = () => {
  // localStorage is to handling the cache value form dev tools of Applciation -> Local Storage
  // localStorage.getItem to get the value with given key in () , and localStorage.removeItem is to clear the value for that key
  // by this we can achieve Clear initial State of cache
  const storedToken = localStorage.getItem(STORAGE_KEYS.TOKEN);
  const storedUser = localStorage.getItem(STORAGE_KEYS.USER);
  if (
    !storedToken ||
    storedToken === "undefined" ||
    storedToken === "null" ||
    !isTokenExpired(token)
  ) {
    // remove token and user from local storage
    localStorage.removeItem(STORAGE_KEYS.TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER);
    // make it to default null values
    // isAuthenticated is Java Script variable to use as authentication check
    return {
      user: null,
      token: null,
      isAuthenticated: false,
    };
  }
  // if token is valid then
  let user = null;
  if (storedUser && storedUser !== "undefined" && storedUser !== "null") {
    try {
      //user = JSON.parse(storedToken);
      // hope this will work
      user = JSON.parse(storedUser);
    } catch {
      // if user data is corrupted we must call with token
      user = getUserInformationFromToken(storedToken);
      if (user) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      }
    }
    // if both token and user is has value and valid then we will pass is Authenticated as true else false
    return { user, token: storedToken, isAuthenticated: !!token && !!user };
  }
};

const authSlice = createSlice({
  name: "auth",
  initialState: { ...getInitialAuthState },
  reducers: {
    setAuth: (state, action) => {
      // based on action. payload we will load the state user and token details
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isAuthenticated = !!(user && token);

      // setting the local storage
      if (token) localStorage.setItem(STORAGE_KEYS.TOKEN, token);
      if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    },
    logout: (state) => {
      localStorage.removeItem(STORAGE_KEYS.TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;
