type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
};

export function Card({ children, className, ...rest }: CardProps) {
  return (
    <div className={`card card-hover p-6 ${className ?? ""}`} {...rest}>
      {children}
    </div>
  );
}
