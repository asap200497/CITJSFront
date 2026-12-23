"use server"

import { api } from  '@/services/api'
import { AxiosError } from 'axios';
import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'


  export async function serverLogin(login: string, password : string){
    try {

      const response = await api.post("/session", { login, password } )

      const expressTime = 60 * 60 * 24 * 30 * 1000;
      const cookieStore = await cookies();
      cookieStore.set("session", response.data.token, { maxAge: expressTime , path: "/" , httpOnly: false, secure: false});
      const authValue = encodeURIComponent(
        JSON.stringify({ name: response.data.name })
      );
      cookieStore.set("auth", authValue, { maxAge: expressTime , path: "/" , httpOnly: false, secure: false} );


    } catch ( err  ) {
       const error = err as AxiosError;
       console.log(error.response?.data);
      return error.response?.data;
    }
    

  }
