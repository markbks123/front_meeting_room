import { useDeviceType } from "@/hooks/useDeviceType";
import { UseLoginFormProps } from "./login.types";
import { useMemo } from "react";
import { initialValues } from "./login.utils";


export const  useLogin  = () =>{

    const isDevice = useDeviceType();
  const improvedValues = useMemo(()=>{
return initialValues;
  },[])

    return{
      data:improvedValues,
      isDevice
    }

}