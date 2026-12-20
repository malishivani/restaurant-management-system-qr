require('dotenv').config();

const app = require('./src/app');

const PORT = Number(process.env.PORT) || 5000;

const HOST = '127.0.0.1';

// Start backend server

const server = app.listen(PORT, HOST, () => {

  console.log('=================================');

  console.log('Restaurant Backend Started');

  console.log(`Server: http://${HOST}:${PORT}`);

  console.log(
    `Health API: http://${HOST}:${PORT}/api/health`
  );

  console.log('=================================');

});

// Handle server errors

server.on('error', (error) => {

  if (error.code === 'EADDRINUSE') {

    console.error(
      `Port ${PORT} is already in use.`
    );

  } else {

    console.error(
      'Server error:',
      error.message
    );

  }

  process.exitCode = 1;

});