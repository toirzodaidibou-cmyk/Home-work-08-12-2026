import { IData } from "@/types/type";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todoApi = createApi({
  reducerPath: "todoApi",

  baseQuery: fetchBaseQuery({
    baseUrl: "https://69fdd7d730ad0a6fd1c18f1c.mockapi.io",
  }),

  tagTypes: ["Todo"],

  endpoints: (builder) => ({
    getTodo: builder.query<IData[], void>({
      query: () => "/data/data",

      providesTags: ["Todo"],
    }),

    addTodo: builder.mutation({
      query: (newUser) => ({
        url: "/data/data",
        method: "POST",
        body: newUser,
      }),

      invalidatesTags: ["Todo"],
    }),
    editTodo: builder.mutation({
  query: ({ id, updatedUser }) => ({
    url: `/data/data/${id}`,
    method: "PUT",
    body: updatedUser,
  }),

  invalidatesTags: ["Todo"],
}),

    deleteTodo: builder.mutation({
      query: (id) => ({
        url: `/data/data/${id}`,
        method: "DELETE",
      }),

      invalidatesTags: ["Todo"],
    }),
  }),
});

export const {
  useGetTodoQuery,
  useDeleteTodoMutation,
  useAddTodoMutation,
  useEditTodoMutation,
} = todoApi;