import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting SpeakUp (Frontend + Backend) ...');

// Start Backend Server
const serverProcess = spawn('node', ['server.js'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true
});

// Start Frontend Vite
const clientProcess = spawn('npx', ['vite'], {
  cwd: __dirname,
  stdio: 'inherit',
  shell: true
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down SpeakUp development servers...');
  serverProcess.kill();
  clientProcess.kill();
  process.exit(0);
});

serverProcess.on('close', (code) => {
  clientProcess.kill();
  process.exit(code);
});

clientProcess.on('close', (code) => {
  serverProcess.kill();
  process.exit(code);
});
