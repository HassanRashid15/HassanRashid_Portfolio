export const smoothScroll = (targetId: string) => {
  const element = document.getElementById(targetId.replace('#', ''));

  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest'
    });
  }
};

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  // Check if it's an anchor link
  if (href.startsWith('/#') || href.startsWith('#')) {
    const targetId = href.replace('/', '');

    // Check if we're on the home page
    if (window.location.pathname === '/') {
      e.preventDefault();
      // We're on home page, just scroll
      smoothScroll(targetId);

      // Update the URL hash without triggering a scroll jump
      window.history.pushState(null, '', href);
    } else {
      // If we're not on the home page, let the default Link behavior navigate
      // RootLayout or HomeContent will handle the scroll-on-load
    }
  }
};
