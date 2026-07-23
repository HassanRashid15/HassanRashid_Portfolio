import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Your mobile-accessible URL
const url = 'http://192.168.1.7:3000';

async function generateQRCode() {
  try {
    console.log('Generating QR code for:', url);
    
    // Generate QR code as PNG
    const qrCodeDataUrl = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    });
    
    // Extract base64 data and save as PNG
    const base64Data = qrCodeDataUrl.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(__dirname, 'qr-code.png'), base64Data, 'base64');
    
    console.log('✅ QR code generated: public/qr-code.png');
    console.log('📱 Scan this QR code to access your PWA on mobile!');
    
  } catch (error) {
    console.error('❌ Error generating QR code:', error);
  }
}

generateQRCode();
