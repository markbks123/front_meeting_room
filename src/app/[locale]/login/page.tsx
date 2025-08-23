"use client";

import { useTranslations } from "next-intl";
import styles from "./login.module.css";
import { Formik, FormikProps } from "formik";
import { LoginFormkeysProps } from "./login.types";
import { useLogin } from "./login.hooks";
import LoginForm from "./login.from";
import { useState } from "react";
import Image from "next/image";
import { initialValues } from "./login.utils";
export default function LoginPage() {
  const { data } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={styles.container}>
      {/* Left image */}
      <div className={styles.left}>
      <Image
          src="/images/meeting.jpg"
          alt="meetingroom"
         fill
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Right form */}
      <div className={styles.right}>
        <div className={styles.box}>
          <div className={styles.logo}>R</div>

          <h1 className={styles.title}>Welcome Back!</h1>
          <p className={styles.subtitle}>Please enter your details</p>

         <Formik
            enableReinitialize
         initialValues={data}
         onSubmit={() =>{}}
         >
           {(props: FormikProps<LoginFormkeysProps>) => {
          return (
            <LoginForm
              {...props}
             
            />
          );
        }}

         </Formik>

          <p className={styles.footer}>
            For inquiries, contact{" "}
            <a href="mailto:alliance@asi-dev2.com">
              alliance@asi-dev2.com
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
