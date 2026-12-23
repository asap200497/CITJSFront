"use client";

import styles from './page.module.scss';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { api } from '@/services/api';
import logoImg from '/public/VigatecLogo.png';
import { AxiosError } from 'axios';
import { Input, Button } from 'antd';
import { setCookie } from 'cookies-next'; // this works client-side
import { toast } from 'react-hot-toast'
import { serverLogin } from "./serverlogin"


export default function Page() {
  const router = useRouter();

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const login = formData.get("login") as string;
    const password = formData.get("password") as string;
    const response = await serverLogin(login, password);


    if (response != undefined) {
      toast.error("LOGIN INVALIDO");
      return;
    }
    router.push("/signed/dashboard");

  };

  return (
    <div className={styles.containerCenter}>
      <Image alt="Tecnologia de Impressao" src={logoImg} width={360} />
      <section className={styles.login}>
        <form onSubmit={handleLogin}>
          <Input
            name="login"
            placeholder="Digite seu login"
            className={styles.inputField}
          />

          <Input.Password
            name="password"
            placeholder="*********"
            className={styles.inputField}
          />
          <Button
            type="primary"
            htmlType="submit"
            className={styles.button}
            block
          >
            Acessar
          </Button>
        </form>
      </section>
    </div>
  );
}
