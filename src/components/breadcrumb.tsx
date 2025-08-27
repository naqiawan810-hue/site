'use client';

import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbLink {
  name: string;
  href?: string;
}

interface BreadcrumbProps {
  links: BreadcrumbLink[];
}

export function Breadcrumb({ links }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
        {links.map((link, index) => (
          <li key={index} className="flex items-center space-x-2">
            {link.href ? (
              <Link href={link.href} className="hover:text-primary transition-colors">
                {link.name}
              </Link>
            ) : (
              <span className="font-medium text-foreground">{link.name}</span>
            )}
            {index < links.length - 1 && (
              <ChevronRight className="h-4 w-4" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
