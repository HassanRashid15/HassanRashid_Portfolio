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

export const handleSmoothScrollWithRouter = (e: React.MouseEvent<HTMLAnchorElement>, href: string, router: { push: (href: string) => void }) => {
  if (href.startsWith('/#') || href.startsWith('#')) {
    const targetId = href.replace('/', '');
    e.preventDefault();

    if (window.location.pathname === '/') {
      smoothScroll(targetId);
      window.history.pushState(null, '', href);
    } else {
      router.push(href);
    }
  }
};

export const smoothScrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

let _pendingScrollToTop = false;

export const markPendingScrollToTop = () => {
  _pendingScrollToTop = true;
};

export const consumePendingScrollToTop = (): boolean => {
  if (_pendingScrollToTop) {
    _pendingScrollToTop = false;
    return true;
  }
  return false;
};
