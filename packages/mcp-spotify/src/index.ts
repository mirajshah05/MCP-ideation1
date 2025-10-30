#!/usr/bin/env node

/**
 * @mbeat/mcp-spotify
 * MCP Server for Spotify integration
 */

import { createLogger } from '@mbeat/shared';

const logger = createLogger('MCP-Spotify');

async function main() {
  logger.info('Starting Spotify MCP Server...');
  logger.info('Version: 0.1.0');
  
  // TODO: Initialize MCP server
  // TODO: Register tools
  // TODO: Start server
  
  logger.info('Spotify MCP Server ready');
}

// Start the server
main().catch((error) => {
  logger.error('Failed to start server:', error);
  process.exit(1);
});

