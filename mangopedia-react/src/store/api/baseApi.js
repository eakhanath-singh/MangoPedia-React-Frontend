import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { API_BASE_URL, STORAGE_KEYS } from "../../utility/constants";

// add main url for base query
const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL + "/api",
  prepareHeaders: (headers, { getState }) => {
    const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    return headers;
  },
});
// wrapper call with Auth for base url

const baseQueryWithAuth = async (args, _api, extraOptions) => {
  const result = await baseQuery(args, _api, extraOptions);
  return result;
};

// calling the base query with Auth in main create api

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithAuth,
  tagTypes: [],
  endpoints: () => ({}),
});
