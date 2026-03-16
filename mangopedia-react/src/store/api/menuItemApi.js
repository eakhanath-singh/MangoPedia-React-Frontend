import { baseApi } from "./baseApi";

export const menuItemApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMenuItems: builder.query({
      query: () => "/MenuItems",
      providesTags: ["MenuItems"],
      transformResponse: (response) => {
        if (response && response.result && Array.isArray(response.result)) {
          return response.result;
        }
        // if (response && Array.isArray(response)) {
        //   return response;
        // }
        return [];
      },
    }),

    getMenuItemById: builder.query({
      query: (id) => `/MenuItems/${id}`,
      providesTags: (result, error, { id }) => [{ type: "MenuItems", id }],
      transformResponse: (response) => {
        if (response && response.result) {
          return response.result;
        }
        return response;
      },
    }),

    createMenuItem: builder.mutation({
      query: (formData) => ({
        url: "/MenuItems",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["MenuItems"],
    }),

    deleteMenuItem: builder.mutation({
      query: (id) => ({
        url: `/MenuItems?id=${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["MenuItems"],
    }),
    updateMenuItem: builder.mutation({
      query: ({ id, formData }) => ({
        url: `/MenuItems?id=${id}`,
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: "MenuItems", id }],
    }),
  }),
});

// FOR GET Calls using getAllDestination and use and query keyword in the export name as useGetAllDestinationQuery
// FOR POST, PUT, DELETE calls use mutation keyword in the export name
export const {
  useGetMenuItemsQuery,
  useCreateMenuItemMutation,
  useDeleteMenuItemMutation,
  useUpdateMenuItemMutation,
  useGetMenuItemByIdQuery,
} = menuItemApi;
