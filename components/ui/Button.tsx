import Link from "next/link";
import styles from "./Button.module.css";

interface ButtonProps {
  variant: "primary" | "secondary" | "ghost";
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  size?: "sm" | "md";
  type?: "button" | "submit" | "reset";
  className?: string;
}

export default function Button({
  variant,
  href,
  onClick,
  children,
  size = "md",
  type = "button",
  className = "",
}: ButtonProps) {
  const classes = [
    "btn",
    `btn--${variant}`,
    size === "sm" ? styles.sm : styles.md,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
