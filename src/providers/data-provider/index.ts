
"use client";

import dataProviderSimpleRest from "@refinedev/simple-rest";
import {getCookieClient}  from '@/lib/cookieClient'

const API_URL = "https://api.fake-rest.refine.dev";

import axios from "axios";

// Create a custom axios instance
const axiosInstance = axios.create({

  baseURL: process.env.NEXT_PUBLIC_API

});

// Function to add token to requests
axiosInstance.interceptors.request.use(
  (config) => {
    // Retrieve the token from wherever it's stored
    config.headers.Authorization = `Bearer ${getCookieClient()}`;
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);



//export const dataProvider =dataProviderSimpleRest(API_URL);

export const dataProvider =dataProviderSimpleRest(process.env.NEXT_PUBLIC_API as string, axiosInstance);


