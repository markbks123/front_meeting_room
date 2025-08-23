import { FormikErrors, FormikProps } from "formik";

export interface LoginFormkeysProps {
    email: string;
    password:string;
}


export interface LoginFormProps extends FormikProps<LoginFormkeysProps> {}


export interface UseLoginFormProps {
    values:LoginFormkeysProps ;
    setFieldValue: (
      field: string,
      value: any,
      shouldValidate?: boolean | undefined
    ) => Promise<void | FormikErrors<LoginFormkeysProps >>;
}