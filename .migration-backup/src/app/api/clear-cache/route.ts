import { NextRequest, NextResponse } from 'next/server';
import { revalidateTag, revalidatePath } from 'next/cache';

// Optimized cache clearing function
const clearAllCache = async () => {
  const startTime = Date.now();
  
  try {
    // Clear Next.js cache in parallel
    const cacheOperations = [
      revalidatePath('/'),
      revalidatePath('/projects'),
      revalidatePath('/testimonials'),
      revalidatePath('/api/*'),
    ];
    
    await Promise.all(cacheOperations);
    
    // Clear any custom cache if using Redis, etc.
    // if (redis) await redis.flushdb();
    
    const duration = Date.now() - startTime;
    return { success: true, duration };
  } catch (error) {
    const duration = Date.now() - startTime;
    return { success: false, error, duration };
  }
};

export async function POST(request: NextRequest) {
  const startTime = Date.now();
  
  try {
    // Run cache clearing in background without blocking
    const cachePromise = clearAllCache();
    
    // Return immediately to UI
    const response = NextResponse.json({ 
      success: true, 
      message: 'Cache clearing initiated',
      timestamp: new Date().toISOString()
    });
    
    // Wait for cache clearing to complete (non-blocking for client)
    cachePromise.then((result) => {
      console.log(`Cache cleared in ${result.duration}ms:`, result);
    }).catch((error) => {
      console.error('Cache clearing failed:', error);
    });
    
    return response;
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to initiate cache clearing' },
      { status: 500 }
    );
  }
}

// Fast GET endpoint for quick cache status
export async function GET() {
  return NextResponse.json({
    status: 'active',
    timestamp: new Date().toISOString(),
    message: 'Cache clearing endpoint is ready'
  });
}
