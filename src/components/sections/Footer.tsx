import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full bg-footer-bg">
      <div className="h-px w-full bg-border" />
      <div className="mx-auto flex max-w-[1200px] flex-col items-center px-5 py-8 text-center sm:px-12">
        <span className="bg-primary-gradient bg-clip-text text-[26px] font-extrabold tracking-[-0.5px] text-transparent">
          M&lt;/&gt;
        </span>

        <p className="mt-4 text-[13px] text-text-muted">
          Built with React <span className="text-sm">💙</span> by{' '}
          <span className="font-semibold text-flutter-blue-light">
            Mostafa Mohamed Elsayed
          </span>{' '}
          · {year}
        </p>

        <p className="mt-2 text-xs text-text-muted">
          Computer &amp; Software Engineer · Egypt
        </p>
      </div>
    </footer>
  );
};
