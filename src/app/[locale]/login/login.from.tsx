"use client";
import { Form } from "formik";
import styles from "./login.from.module.css";
import Input from "@/component/share/input/input";
import { DEVICE_TYPE } from "@/utils/type";
import { LoginFormProps } from "./login.types";
import PasswordInput from "@/component/share/input/passwordInput";
import Button from "@/component/share/button/button";

const LoginForm = ({ values, setFieldValue, handleSubmit }: LoginFormProps) => {
  return (
    <Form className={styles.container}>
      <section className={styles.form}>
        <div className={styles.content}>
          <Input
            label="Email"
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className={styles["w-100"]}
          />
      
          <PasswordInput
            label="Password"
            type="password"
            id="password"
            name="password"
            placeholder="รหัสผ่าน"
            required
          />
          
          <div className={styles.loginBtnContainer}>
          <Button variant="primary" size="medium" fullWidth >
              Login
          </Button>
      
          </div>
           
        </div>
      </section>
    </Form>
  );
};

export default LoginForm;
