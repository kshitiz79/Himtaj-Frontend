import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getBaseUrl } from "../../../utils/baseURL";

export const heroesApi = createApi({
  reducerPath: "heroesApi",
  baseQuery: fetchBaseQuery({
    baseUrl: `${getBaseUrl()}/api/heroes`,
    credentials: "include",
  }),
  tagTypes: ["Heroes"],
  endpoints: (builder) => ({
    fetchAllHeroes: builder.query({
      query: ({ isActive } = {}) => {
        const queryParams = new URLSearchParams();
        if (isActive !== undefined) {
          queryParams.append('isActive', isActive.toString());
        }
        return `/?${queryParams.toString()}`;
      },
      providesTags: ["Heroes"],
    }),

    fetchHeroById: builder.query({
      query: (id) => `/${id}`,
      providesTags: (result, error, id) => [{ type: "Hero", id }],
    }),

    addHero: builder.mutation({
      query: (newHero) => ({
        url: "/create-hero",
        method: "POST",
        body: newHero,
      }),
      invalidatesTags: ["Heroes"],
    }),

    updateHero: builder.mutation({
      query: ({ id, ...rest }) => ({
        url: `/update-hero/${id}`,
        method: "PATCH",
        body: rest,
        credentials: "include",
      }),
      invalidatesTags: ["Heroes"],
    }),

    deleteHero: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (result, error, id) => [{ type: "Heroes", id }],
    }),
  }),
});

export const {
  useFetchAllHeroesQuery,
  useFetchHeroByIdQuery,
  useAddHeroMutation,
  useUpdateHeroMutation,
  useDeleteHeroMutation,
} = heroesApi;

export default heroesApi;