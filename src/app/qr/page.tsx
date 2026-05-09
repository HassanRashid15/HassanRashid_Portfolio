"use client";
import React from 'react';

export default function QRCodePage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        <h1 className="text-3xl font-bold mb-4">Scan to Access PWA</h1>
        <p className="text-gray-400 mb-8">
          Scan this QR code with your phone camera to open your portfolio PWA
        </p>
        
        <div className="bg-white p-4 rounded-lg inline-block mb-8">
          <img
            src="/qr-code.png"
            alt="QR Code for PWA"
            width={300}
            height={300}
            className="w-full h-auto"
          />
        </div>
        
        <div className="space-y-4 text-sm">
          <div className="bg-gray-900 p-4 rounded-lg">
            <p className="text-gray-400 mb-2">Your portfolio URL:</p>
            <p className="font-mono text-green-400 break-all">
              {"https://hassan-rashid-portfolio.vercel.app"}
            </p>
          </div>
          
          <div className="text-gray-500">
            <p>Android: Open Chrome → Scan QR</p>
            <p>iPhone: Open Camera → Scan QR</p>
          </div>
        </div>
        
        <div className="mt-8">
          <a
            href="/"
            className="inline-block bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg transition-colors"
          >
            Back to Portfolio
          </a>
        </div>
      </div>
    </div>
  );
}

