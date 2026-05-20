import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-low dark:bg-surface-dim w-full py-lg border-t border-primary/5">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop gap-md max-w-7xl mx-auto">
        <div className="font-headline-sm text-headline-sm text-primary">Wynnsea</div>
        
        <p className="font-body-sm text-body-sm text-secondary dark:text-secondary-fixed-dim text-center md:text-left">
          © {new Date().getFullYear()} Wayan Deva Adhisthanaya. Dibuat dengan ketenangan.
        </p>
        
        <div className="flex gap-md">
          <a 
            className="font-body-sm text-body-sm text-secondary hover:text-primary transition-colors" 
            href="https://www.linkedin.com/in/wayan-deva/" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a 
            className="font-body-sm text-body-sm text-secondary hover:text-primary transition-colors" 
            href="mailto:wayaandeva123@gmail.com"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
