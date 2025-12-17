import type { ButtonHTMLAttributes } from "react";
import "./Button.css";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "ghost" };

export default function Button({ variant = "primary", ...props }: Props) {
  return <button className={`btn ${variant}`} {...props} />;
}
