import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { Todo } from "../../types/todo";

const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: "https://dummyjson.com" }),
  endpoints: (builder) => ({
    //
    getAllTodos: builder.query<Todo[], void>({
      query: () => {
        return "/todos";
      },
      transformResponse: (data: { todos?: Todo[] }) => {
        return data?.todos || [];
      },
    }),
    //
    getTodo: builder.query({
      query: (id) => {
        return `/todos/${id}`;
      },
    }),
  }),
});

export const { useGetAllTodosQuery,useLazyGetTodoQuery } = api;

export default api;
