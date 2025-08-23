import { useDeviceType } from "@/hooks/useDeviceType";
import { useField } from "formik";
import { useState, useEffect } from "react";
import { UsePasswordInputProps } from "./input.types";

export const usePasswordInput = ({ name, disabled }: UsePasswordInputProps) => {
  const [field, meta] = useField(name);
  const isDevice = useDeviceType();
  const [isHide, setIsHide] = useState<boolean>(true);

  const handleClickHide = () => {
    if (disabled) {
    } else {
      setIsHide((prev) => !prev);
    }
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const trimmedValue = e.target.value.trim();
    const noSpaces = trimmedValue.replace(/\s/g, "");
    const newEvent = {
      ...e,
      target: {
        ...e.target,
        name: field.name,
        value: noSpaces,
      },
    };
    field.onChange(newEvent);
  };

  useEffect(() => {
    if (disabled) {
      setIsHide(true);
    }
  }, [disabled]);

  return { handleClickHide, handleOnChange, isHide, meta, field, isDevice };
};
