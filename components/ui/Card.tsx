type CardProps = {
  children: React.ReactNode;
  className?: string;
};

const Card = ({ children, className = "" }: CardProps) => {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-surface p-6 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
