export const smoothScroll = (targetId: string) => {
  const element = document.getElementById(targetId.replace('#', ''));

  if (element) {
    // Add a small delay to ensure the page is fully loaded
    setTimeout(() => {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      });
    }, 100);
  }
};

export const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  // Check if it's an anchor link
  if (href.startsWith('/#') || href.startsWith('#')) {
    const targetId = href.replace('/', '');

    // Always prevent default and handle scrolling manually
    e.preventDefault();

    // Check if we're on the home page
    if (window.location.pathname === '/') {
      // We're on home page, just scroll
      smoothScroll(targetId);

      // Update the URL hash without triggering a scroll jump
      window.history.pushState(null, '', href);
    } else {
      // If we're not on the home page, navigate to home with hash
      // Use window.location for now since we don't have router access here
      window.location.href = href;
    }
  }
};

// New function for use with Next.js router
export const handleSmoothScrollWithRouter = (e: React.MouseEvent<HTMLAnchorElement>, href: string, router: any) => {
  // Check if it's an anchor link
  if (href.startsWith('/#') || href.startsWith('#')) {
    const targetId = href.replace('/', '');

    // Always prevent default and handle scrolling manually
    e.preventDefault();

    // Check if we're on the home page
    if (window.location.pathname === '/') {
      // We're on home page, just scroll
      smoothScroll(targetId);

      // Update the URL hash without triggering a scroll jump
      window.history.pushState(null, '', href);
    } else {
      // If we're not on the home page, navigate to home with hash using router
      router.push(href);
    }
  }
};
