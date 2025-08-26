import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
const api = createApi({
  reducerPath: "api",
  // keepUnusedDataFor:10,
  refetchOnFocus:true,
  tagTypes: ['Todo'],
  baseQuery: fetchBaseQuery({
    baseUrl: "https://dummyjson.com",
  }),
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  endpoints: (_builder) => ({}),
});
export default api;
