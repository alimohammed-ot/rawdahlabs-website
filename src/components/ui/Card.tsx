interface CardProps {
  children: React.ReactNode;
  hoverable?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  hoverable = false,
  className = "",
}) => {
  const hoverStyle = hoverable
    ? "hover:shadow-2xl hover:scale-105 cursor-pointer"
    : "";

  return (
    <div
      className={`bg-white p-6 shadow-lg rounded-lg border border-gray-200 transition-all duration-300 ${hoverStyle} ${className}`}
    >
      {children}
    </div>
  );
};
