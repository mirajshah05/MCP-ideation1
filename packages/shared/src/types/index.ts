/**
 * Common types shared across MBeat packages
 */

/**
 * Music playback state
 */
export enum PlaybackState {
  PLAYING = 'playing',
  PAUSED = 'paused',
  STOPPED = 'stopped',
  UNKNOWN = 'unknown'
}

/**
 * Activity state in the IDE
 */
export enum ActivityState {
  DEEP_CODING = 'deep-coding',
  READING_CODE = 'reading-code',
  AI_CHATTING = 'ai-chatting',
  AI_RESULTS_READY = 'ai-results-ready',
  IDLE = 'idle',
  UNKNOWN = 'unknown'
}

/**
 * Music mode based on context
 */
export enum MusicMode {
  FOCUS_CODING = 'focus-coding',
  CALM_READING = 'calm-reading',
  MEETING_PAUSED = 'meeting-paused',
  FREE_TIME = 'free-time',
  AI_NOTIFICATION = 'ai-notification'
}

/**
 * Music category for intelligent selection
 */
export interface MusicCategory {
  energy: 'low' | 'medium' | 'high';
  mood: 'calm' | 'focused' | 'energetic' | 'happy' | 'neutral';
  vocalPresence: 'instrumental' | 'low-vocal' | 'vocal-heavy';
  tempo: 'slow' | 'moderate' | 'fast';
}

/**
 * Track information
 */
export interface Track {
  id: string;
  name: string;
  artist: string;
  album: string;
  duration: number;
  uri: string;
  category?: MusicCategory;
}

/**
 * Calendar event
 */
export interface CalendarEvent {
  id: string;
  subject: string;
  start: Date;
  end: Date;
  isAllDay: boolean;
  isMeeting: boolean;
  location?: string;
}

/**
 * Meeting status
 */
export interface MeetingStatus {
  inMeeting: boolean;
  currentEvent?: CalendarEvent;
  nextEvent?: CalendarEvent;
  minutesUntilNext?: number;
}

/**
 * MCP Server configuration
 */
export interface MCPServerConfig {
  name: string;
  command: string;
  args: string[];
  env?: Record<string, string>;
}

/**
 * Result type for operations that can fail
 */
export type Result<T, E = Error> = 
  | { success: true; data: T }
  | { success: false; error: E };

