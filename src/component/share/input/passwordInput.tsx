import { InputProps } from "./input.types";
import styles from "./input.module.css";

import cx from "classnames";
import { DEVICE_TYPE } from "@/utils/type";
import { usePasswordInput } from "./passwordInput.hooks";
import SvgIcon from "@/component/svgIcon/svgIcon";

const PasswordInput = <T,>({
  name,
  className,
  label,
  required = false,
  iconName = "forgotClosePass",
  ...props
}: InputProps<T>) => {
  const { handleClickHide, handleOnChange, isHide, meta, field, isDevice } =
    usePasswordInput({
      name,
      disabled: props.disabled || false,
    });

  return (
    <div className={cx(styles.container, className)}>
      {iconName && (
        <div className={styles.password} onClick={handleClickHide}>
          <SvgIcon
            icon={
              iconName === "forgotClosePass" && isHide
                ? "forgotClosePass"
                : iconName === "forgotClosePass"
                ? "forgotPass"
                : iconName
            }
            width={[DEVICE_TYPE.MOBILE].includes(isDevice) ? 18 : 24}
            height={[DEVICE_TYPE.MOBILE].includes(isDevice) ? 18 : 24}
          />
        </div>
      )}
      {label && (
        <label htmlFor={props.id || name}>
          {label} {required && <span>*</span>}
        </label>
      )}
      <input
        {...field}
        {...props}
        type={isHide ? "password" : "text"}
        className={meta.touched && meta.error ? styles.error : ""}
        onChange={handleOnChange}
      />
      {meta.touched && meta.error && (
        <small className={styles.error}>{meta.error}</small>
      )}
    </div>
  );
};

export default PasswordInput;
