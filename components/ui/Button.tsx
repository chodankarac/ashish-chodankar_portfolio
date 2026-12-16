import React from "react";
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  href?: string;
  className?: string;
};
const Button = ({
  children,
  variant = "primary",
  href,
  className = "",
}: ButtonProps) => {
  const variants = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-500 text-white hover:bg-gray-600",
    ghost: "bg-transparent text-blue-500 hover:bg-blue-100",
  };
  const styles = `inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-colors ${variants[variant]} ${className}`;
  if (href) {
    return (
      <a href={href} className={styles}>
        {children}
      </a>
    );
  }
  return <button className={styles}>{children}</button>;
};

export default Button;
