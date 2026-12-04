import React from 'react';
import { Link } from 'react-router-dom';

export interface SiloLinkItem {
  label: string;
  to: string;
}

interface SiloLinksSectionProps {
  title: string;
  links: SiloLinkItem[];
}

export const SiloLinksSection: React.FC<SiloLinksSectionProps> = ({ title, links }) => {
  return (
    <section className="py-10 border-t border-border/50 bg-muted/20" aria-label={title}>
      <div className="container mx-auto px-4">
        <h2 className="text-lg font-bold text-foreground mb-4">{title}</h2>
        <div className="flex flex-wrap gap-2">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-background border border-border hover:border-primary hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
