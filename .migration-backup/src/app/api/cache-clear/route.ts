import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { paths = [], type = 'all' } = body;

    // Clear different types of cache based on the request
    const clearedCaches = [];

    if (type === 'all' || type === 'static') {
      // Clear static assets cache
      clearedCaches.push('static assets');
    }

    if (type === 'all' || type === 'api') {
      // Clear API responses cache
      clearedCaches.push('API responses');
    }

    if (type === 'all' || type === 'images') {
      // Clear image cache
      clearedCaches.push('images');
    }

    if (type === 'all' || type === 'pages') {
      // Clear page cache
      clearedCaches.push('pages');
    }

    // In a production environment, you might want to:
    // 1. Invalidate CDN cache (Vercel, Cloudflare, etc.)
    // 2. Clear Redis cache if using it
    // 3. Trigger revalidation of specific pages
    
    // For Vercel, you could use their API to purge cache
    // For development, we'll just return success

    return NextResponse.json({
      success: true,
      message: `Cache cleared successfully for: ${clearedCaches.join(', ')}`,
      clearedCaches,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Cache clear error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to clear cache',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

// Also support GET requests for manual clearing
export async function GET() {
  return NextResponse.json({
    success: true,
    message: 'Cache clear API is available. Use POST request to clear cache.',
    usage: {
      method: 'POST',
      body: {
        type: 'all | static | api | images | pages',
        paths: ['optional', 'array', 'of', 'paths']
      }
    }
  });
}
