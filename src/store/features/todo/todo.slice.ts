import type { Todo } from "../../../types/todo";
import api from "../api.slice";

const todoAPI = api.injectEndpoints({
  endpoints: (builder) => ({
    // GET All TODOS
    getAllTodos: builder.query<Todo[], void>({
      query: () => {
        return "/todos";
      },
      providesTags: ["Todo"],
      transformResponse: (data: { todos?: Todo[] }) => {
        return data?.todos || [];
      },
    }),
    // GET Single TODO
    getTodo: builder.query({
      query: (id) => {
        return `/todos/${id}`;
      },
    }),

    // DELETE Single TODO
    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/todos/${id}`,
        method: "DELETE",
      }),
      onQueryStarted: (id, { dispatch, queryFulfilled }) => {
        const action = dispatch(
          api.util.updateQueryData("getAllTodos", undefined, (todos) => {
            return todos?.filter((todo) => todo.id !== id);
          })
        );
        queryFulfilled.catch(() => {
          action.undo();
        });
      },
    }),

    // ADD TODO
    addTodo: builder.mutation({
      query: (params) => ({
        url: "/todos/add",
        method: "POST",
        body: params,
      }),
      invalidatesTags: ["Todo"],
    }),
  }),
});

export const {
  useGetAllTodosQuery,
  useLazyGetTodoQuery,
  useDeleteTodoMutation,
  useAddTodoMutation,
} = todoAPI;

export default todoAPI;
