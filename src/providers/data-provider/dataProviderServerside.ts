"use client";

import {
  DataProvider,
  GetListParams,
  GetListResponse,
  BaseRecord,
} from "@refinedev/core";

import dataProviderSimpleRest from "@refinedev/simple-rest";
import { getCookieClient } from "@/lib/cookieClient";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API as string;

const axiosInstance = axios.create({
  baseURL: API_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {
    config.headers.Authorization = `Bearer ${getCookieClient()}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Base provider from simple-rest
const baseProvider = dataProviderSimpleRest(API_URL, axiosInstance);

// Custom wrapper with properly typed getList
export const dataProviderServerside: DataProvider = {
  ...baseProvider,

    getList: async <TData extends BaseRecord = BaseRecord>(
      params: GetListParams
    ): Promise<GetListResponse<TData>> => {
      const { resource, pagination, filters } = params;
      const page = pagination?.current || 1;
      const pageSize = pagination?.pageSize || 10;

      const query: Record<string, any> = {
        page,
        pageSize,
      };
        if (filters) {
          filters.forEach((filter, index) => {
            if ("field" in filter && "operator" in filter && "value" in filter) {
              query[`filters[${index}][field]`] = filter.field;
              query[`filters[${index}][operator]`] = filter.operator;
              query[`filters[${index}][value]`] = filter.value;
            }
      });
   }
    const response = await axiosInstance.get(`/${resource}`, {
          params: query,
    });

    return {
      data: response.data.data,
      total: response.data.total,
    };
  },
};
