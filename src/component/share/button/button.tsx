import cx from "classnames";
import styles from "./button.module.css";
import { ButtonProps } from "./button.types";

const Button = ({
  children,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  icon,
  className,
  ...props
}: ButtonProps) => {
  return (
    <button
      className={cx(
        styles.button,
        styles[variant],
        styles[size],
        { [styles.fullWidth]: fullWidth },
        className
      )}
      {...props}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
