module.exports = {
  testDir: './browser',
  use: { baseURL: 'http://127.0.0.1:3107' },
  webServer: { command: 'node server.js --demo', port: 3107, env: { PORT: '3107' } },
};
