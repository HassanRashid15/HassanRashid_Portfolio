'use client';

import { useEffect } from 'react';

export function EnvTest() {
  useEffect(() => {
    console.log("=== ENVIRONMENT VARIABLES TEST ===");
    console.log("NEXT_PUBLIC_BREVO_API_KEY exists:", !!process.env.NEXT_PUBLIC_BREVO_API_KEY);
    console.log("NEXT_PUBLIC_BREVO_API_KEY length:", process.env.NEXT_PUBLIC_BREVO_API_KEY?.length || 0);
    console.log("NEXT_PUBLIC_BREVO_SENDER_EMAIL:", process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL);
    console.log("NEXT_PUBLIC_BREVO_SENDER_NAME:", process.env.NEXT_PUBLIC_BREVO_SENDER_NAME);
    console.log("=====================================");
  }, []);

  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'red', 
      color: 'white', 
      padding: '10px',
      zIndex: 9999,
      fontSize: '12px'
    }}>
      <div>API Key: {process.env.NEXT_PUBLIC_BREVO_API_KEY ? 'LOADED' : 'NOT LOADED'}</div>
      <div>Email: {process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL || 'NOT SET'}</div>
    </div>
  );
}
