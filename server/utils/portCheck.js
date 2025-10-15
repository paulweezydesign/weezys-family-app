const net = require('net');

/**
 * Check if a port is in use
 * @param {number} port - The port to check
 * @returns {Promise<boolean>} - True if port is in use, false otherwise
 */
function isPortInUse(port) {
  return new Promise((resolve) => {
    const server = net.createServer()
      .once('error', () => {
        // Port is in use
        resolve(true);
      })
      .once('listening', () => {
        // Port is free, close the server
        server.close();
        resolve(false);
      })
      .listen(port);
  });
}

/**
 * Find an available port starting from the given port
 * @param {number} startPort - The port to start checking from
 * @returns {Promise<number>} - The first available port
 */
async function findAvailablePort(startPort) {
  let port = startPort;
  let inUse = true;
  
  while (inUse) {
    inUse = await isPortInUse(port);
    if (inUse) {
      console.log(`Port ${port} is in use, trying ${port + 1}...`);
      port++;
    }
  }
  
  return port;
}

module.exports = {
  isPortInUse,
  findAvailablePort
};