import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utils/baseURL";

export const bannersApi = createApi({
  reducerPath: "bannersApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/banners`,
    credentials: "include",
  }),
  tagTypes: ["Banners"],
  endpoints: (builder) => ({
    fetchAllBanners: builder.query({
      query: ({ isActive } = {}) => {
        const queryParams = new URLSearchParams();
        if (isActive !== undefined) {
          queryParams.append('isActive', isActive.toString());
        }
        return `/?${queryParams.toString()}`;
      },
      providesTags: ["Banners"],
    }),

    fetchBannerById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Banner", id }],
    }),

    addBanner: builder.mutation({
      query: (newBanner) => ({
        url: "/create-banner",
        method: "POST",
        body: newBanner,
      }),
      invalidatesTags: ["Banners"],
    }),

    updateBanner: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/update-banner/${id}`,
        method: "PATCH",
        body: rest,
        credentials: "include",
      }),
      invalidatesTags: ["Banners"],
    }),

    deleteBanner: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Banners", id }],
    }),
  }),
});

export const {
  useFetchAllBannersQuery,
  useFetchBannerByIdQuery,
  useAddBannerMutation,
  useUpdateBannerMutation,
  useDeleteBannerMutation,
} = bannersApi;

export default bannersApi;