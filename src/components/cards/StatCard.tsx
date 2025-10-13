interface StatCardProps {
  label: string;
  value: string;
  description: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  description,
}) => {
  return (
    <div className="text-center">
      <div className="mb-2 text-sm font-semibold text-saudi-green uppercase tracking-wide">
        {label}
      </div>
      <div className="mb-2 text-3xl md:text-4xl font-bold text-primary-navy">
        {value}
      </div>
      <div className="text-base text-gray-600">{description}</div>
    </div>
  );
};
