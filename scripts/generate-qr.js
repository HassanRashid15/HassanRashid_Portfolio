import QRCode from 'qrcode';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, '..', 'public');

// Your mobile-accessible URL
const url = process.env.QR_TARGET_URL || 'http://192.168.1.7:3000';

async function generateQRCode() {
  try {
    console.log('Generating QR code for:', url);

    const qrCodeDataUrl = await QRCode.toDataURL(url, {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    });

    const base64Data = qrCodeDataUrl.replace(/^data:image\/png;base64,/, '');
    fs.writeFileSync(path.join(publicDir, 'qr-code.png'), base64Data, 'base64');

    console.log('QR code generated: public/qr-code.png');
  } catch (error) {
    console.error('Error generating QR code:', error);
    process.exitCode = 1;
  }
}

generateQRCode();
