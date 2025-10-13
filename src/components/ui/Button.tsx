interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  className?: string;
  fullWidth?: boolean;
  type?: "button" | "submit" | "reset";
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  className = "",
  fullWidth = false,
  type = "button",
}) => {
  const baseStyles = `
    inline-flex items-center justify-center font-medium rounded-lg
    transition-all duration-300 cursor-pointer border-2
    ${fullWidth ? "w-full" : ""}
  `;

  const variantStyles = {
    primary:
      "bg-saudi-green text-white border-saudi-green hover:bg-saudi-green/90 hover:shadow-lg hover:scale-105 font-semibold",
    secondary:
      "bg-transparent text-primary-navy border-primary-navy hover:bg-primary-navy hover:text-white",
    ghost:
      "bg-transparent text-white border-white hover:bg-white hover:text-primary-navy",
  };

  const sizeStyles = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </button>
  );
};
