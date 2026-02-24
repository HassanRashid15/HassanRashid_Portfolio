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
    e.preventDefault();
    const targetId = href.replace('/', '');
    
    // Check if we're not on the home page
    if (window.location.pathname !== '/') {
      // Navigate to home page with hash, then scroll
      window.location.href = '/' + targetId;
    } else {
      // We're on home page, just scroll
      smoothScroll(targetId);
    }
  }
};
