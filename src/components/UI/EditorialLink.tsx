import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

interface EditorialLinkProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  external?: boolean;
  variant?: 'primary' | 'secondary' | 'inline';
  className?: string;
}

const EditorialLink: React.FC<EditorialLinkProps> = ({
  children,
  to,
  href,
  external = false,
  variant = 'inline',
  className = '',
}) => {
  const styles = {
    primary:
      'group inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-navy-900 dark:bg-ink text-white dark:text-navy-950 text-sm font-medium rounded-md hover:bg-accent dark:hover:bg-accent dark:hover:text-white transition-colors duration-150',
    secondary:
      'group inline-flex items-center justify-center gap-2.5 px-5 py-3 border border-hairlineStrong bg-surface text-ink text-sm font-medium rounded-md hover:border-accent hover:text-accent transition-colors duration-150',
    inline:
      'group inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent transition-colors duration-150 underline decoration-hairlineStrong underline-offset-4 hover:decoration-accent',
  };

  const classes = `${styles[variant]} ${className}`;

  const icon = external ? (
    <ArrowUpRight
      size={15}
      strokeWidth={1.75}
      className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  ) : (
    <ArrowRight
      size={15}
      strokeWidth={1.75}
      className="transition-transform duration-150 group-hover:translate-x-0.5"
    />
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        <span>{children}</span>
        {icon}
      </Link>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      <span>{children}</span>
      {icon}
    </a>
  );
};

export default EditorialLink;
