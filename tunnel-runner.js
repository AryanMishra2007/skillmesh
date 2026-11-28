const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// 1. Start Web Server
console.log('[1/2] Starting local web server on port 8080...');
const serverProcess = spawn('node', ['server.js'], {
  cwd: __dirname,
  stdio: 'inherit'
});

serverProcess.on('error', (err) => {
  console.error('Failed to start server:', err);
});

// 2. Start Cloudflare Tunnel
console.log('[2/2] Starting Cloudflare Tunnel...');
const cloudflaredBin = path.join(__dirname, 'cloudflared.exe');

const tunnelProcess = spawn(cloudflaredBin, [
  'tunnel',
  '--url', 'http://127.0.0.1:8080',
  '--http-host-header', 'localhost'
], {
  cwd: __dirname
});

let urlFound = false;

function processOutput(data) {
  const text = data.toString();
  process.stdout.write(text);

  // Match https://*.trycloudflare.com
  const match = text.match(/https:\/\/[a-zA-Z0-9-]+\.trycloudflare\.com/);
  if (match && !urlFound) {
    urlFound = true;
    const publicUrl = match[0];
    fs.writeFileSync(path.join(__dirname, 'public_url.txt'), publicUrl, 'utf8');
    console.log('\n======================================================');
    console.log('>>> SKILLMESH IS LIVE ONLINE! <<<');
    console.log('Public URL: ' + publicUrl);
    console.log('======================================================\n');
  }
}

tunnelProcess.stdout.on('data', processOutput);
tunnelProcess.stderr.on('data', processOutput);

tunnelProcess.on('close', (code) => {
  console.log('Cloudflare tunnel exited with code:', code);
  serverProcess.kill();
  process.exit(code);
});

process.on('SIGINT', () => {
  tunnelProcess.kill();
  serverProcess.kill();
  process.exit();
});

process.on('SIGTERM', () => {
  tunnelProcess.kill();
  serverProcess.kill();
  process.exit();
});
