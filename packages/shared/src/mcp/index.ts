/**
 * MCP-related utilities and helpers
 */

import { MCPServerConfig } from '../types';

/**
 * Validates MCP server configuration
 */
export function validateMCPConfig(config: MCPServerConfig): boolean {
  return !!(
    config.name &&
    config.command &&
    Array.isArray(config.args)
  );
}

/**
 * Creates a standard MCP error response
 */
export function createMCPError(code: string, message: string, data?: any) {
  return {
    error: {
      code,
      message,
      data
    }
  };
}

/**
 * Creates a standard MCP success response
 */
export function createMCPSuccess<T>(data: T) {
  return {
    success: true,
    data
  };
}

