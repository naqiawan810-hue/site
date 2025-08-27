import { LogoIcon } from './icons';

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container py-8">
        <div className="flex flex-col items-center justify-center gap-4 md:flex-row md:justify-between">
          <div className="flex items-center space-x-2">
            <LogoIcon className="h-6 w-6" />
            <span className="font-bold font-headline">ZeroCommerce Lite</span>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} ZeroCommerce Lite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
