# Portfolio Cache Configuration Guide

## Overview

This portfolio uses a balanced caching strategy that ensures instant updates while maintaining good performance and enabling browser back/forward cache.

## Changes Made

### 1. Reduced Aggressive Caching

- **Image caching**: Reduced from 30 days to 24 hours
- **Static assets**: Reduced from 1 year to 24 hours with revalidation
- **Dynamic pages**: Optimized for back/forward cache compatibility

### 2. Back/Forward Cache Compatible Rendering

- All main pages now use `dynamic = 'auto'` rendering
- `revalidate: 0` ensures fresh content while allowing bfcache
- API calls use `cache: 'no-store'` option

### 3. Cache Headers

- **Static assets** (`/_next/static/*`): 1 year immutable (unchanged)
- **Dynamic pages** (`/projects`, `/project-detail`): `private, max-age=0, must-revalidate`
- **API routes**: no-store, no-cache, must-revalidate
- **Images**: 24 hours with must-revalidate
- **CSS/JS**: 24 hours with must-revalidate

### 4. Asset Versioning

- Package version updated to 1.0.0 for cache busting
- Build hashes will automatically update when content changes

## Back/Forward Cache (bfcache) Optimization

### What Changed

- Removed `no-store` headers from main pages
- Changed from `force-dynamic` to `auto` dynamic rendering
- Used `private, max-age=0, must-revalidate` instead of `no-store`

### Why This Works

- **bfcache eligible**: Pages can now be stored in back/forward cache
- **Fresh content**: `must-revalidate` ensures content is fresh when returning
- **Performance**: Instant navigation when using browser back/forward buttons
- **Updates**: Still shows latest content on page refresh

## Cache Behavior

### Static Assets

- Next.js build files: 1 year (immutable)
- Images: 24 hours (revalidated on request)
- CSS/JS: 24 hours (revalidated on request)

### Dynamic Content

- Main pages: bfcache enabled with revalidation
- API responses: No caching
- Form submissions: No caching

## Benefits

✅ **Instant Updates**: Changes appear immediately on refresh
✅ **Back/Forward Cache**: Fast browser navigation
✅ **Performance**: Static assets still cached appropriately
✅ **SEO**: Server-side rendering maintained
✅ **User Experience**: Best of both worlds - speed + freshness

## Development Notes

- During development (`npm run dev`), caching is minimal by default
- Production builds will use the configured cache headers
- Vercel's edge caching respects these headers
- Browser cache will respect the new TTL values

## Testing Cache Behavior

1. **Clear browser cache** and reload to see fresh content
2. **Test back/forward cache**: Navigate away then back using browser buttons
3. **Check Network tab** in DevTools to verify cache headers
4. **Test updates** by making changes and redeploying
5. **Verify API calls** return fresh data

## Chrome DevTools Testing

The back/forward cache test should now pass:

- ✅ No WebSocket conflicts (none found in codebase)
- ✅ No `no-store` cache control on main resources
- ✅ bfcache eligible pages

## Future Optimizations

- Consider ISR (Incremental Static Regeneration) for semi-static content
- Implement CDN-level caching rules if needed
- Add cache warming for frequently accessed assets
- Monitor cache hit rates and adjust TTLs accordingly
- Consider service worker for offline support
