import { baseApi } from "./baseApi";

export const ordersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (userId = "") => ({
        url: "/OrdersHeader",
        params: userId ? { userId } : {},
      }),
      providesTags: ["Order"],
      transformResponse: (response) => {
        if (response && response.result && Array.isArray(response.result)) {
          return response.result;
        }
        if (response && Array.isArray(response)) {
          return response;
        }
        return [];
      },
    }),

    getOrderById: builder.query({
      query: (id) => `/OrdersHeader/${id}`,
      providesTags: (result, error, { id }) => [{ type: "Order", id }],
      transformResponse: (response) => {
        if (response && response.result) {
          return response.result;
        }
        return response;
      },
    }),

    createOrder: builder.mutation({
      query: (formData) => ({
        url: "/OrdersHeader",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Order"],
    }),

    updateOrder: builder.mutation({
      query: ({ orderId, orderData }) => ({
        url: `/OrdersHeader/${orderId}`,
        method: "PUT",
        body: orderData,
      }),
      invalidatesTags: (result, error, { orderId }) => [
        { type: "Order", orderId },
      ],
    }),

    // for updating roder detals of rating
    updateOrderDetails: builder.mutation({
      query: ({ orderDetailsId, rating }) => ({
        url: `/OrderDetails/${orderDetailsId}`,
        method: "PUT",
        body: {
          orderDetailsId: orderDetailsId,
          rating: rating,
        },
      }),
      invalidatesTags: ["Order", "MenuItems"],
    }),
  }),
});

// FOR GET Calls using getAllDestination and use and query keyword in the export name as useGetAllDestinationQuery
// FOR POST, PUT, DELETE calls use mutation keyword in the export name
export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
  useUpdateOrderMutation,
  useUpdateOrderDetailsMutation,
} = ordersApi;
