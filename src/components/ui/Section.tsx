interface SectionProps {
  children: React.ReactNode;
  bg?: "white" | "gray" | "navy";
  className?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  bg = "white",
  className = "",
  id,
}) => {
  const bgClasses = {
    white: "bg-white",
    gray: "bg-gray-50",
    navy: "bg-primary-navy",
  };

  return (
    <section id={id} className={`py-16 md:py-24 ${bgClasses[bg]} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
};

interface SectionTitleProps {
  children: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  subtitle,
  centered = false,
  light = false,
}) => {
  return (
    <div className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-bold mb-4 text-3xl md:text-4xl ${
          light ? "text-white" : "text-primary-navy"
        }`}
      >
        {children}
      </h2>
      {subtitle && (
        <p
          className={`max-w-3xl mx-auto text-lg md:text-xl ${
            light ? "text-gray-200" : "text-gray-600"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
