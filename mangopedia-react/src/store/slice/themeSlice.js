import { createSlice } from "@reduxjs/toolkit";

const getInitialState = {
  // localStorage is to handling the cache value form dev tools of Applciation -> Local Storage
  // localStorage.getItem to get the value with given key in () , and localStorage.removeItem is to clear the value for that key
  // by this we can achieve Clear initial State of cache
  theme: localStorage.getItem("bs-theme-mango") || "light",
};

const themeSlice = createSlice({
  name: "theme",
  initialState: getInitialState,
  reducers: {
    toggleTheme: (state) => {
      // based on action. payload we will load the state user and token details
      state.theme = state.theme === "light" ? "dark" : "light";

      // setting the local storage
      localStorage.setItem("bs-theme-mango", state.theme);
      // setting this to body attribute
      document.body.setAttribute("data-bs-theme", state.theme);
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;
