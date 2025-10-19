import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import qrcode from 'qrcode-terminal';
import { networkInterfaces } from 'os';

function getIPAddress() {
  const nets = networkInterfaces();
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

const ip = getIPAddress();
const url = `http://${ip}:3000`;

console.log('🚀 Starting development server...\n');
console.log('📱 Mobile Access URL:', url);
console.log('\n📲 QR Code:');
qrcode.generate(url, { small: true });

// Start the Vite dev server
const vite = spawn('npx', ['vite'], { stdio: 'inherit', shell: true });

vite.on('error', (error) => {
  console.error('Failed to start server:', error);
});