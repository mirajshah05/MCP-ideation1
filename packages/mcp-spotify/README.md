# @mbeat/mcp-spotify

MCP Server for Spotify integration in MBeat.

## Features

- Play/pause/skip track controls
- Playlist management
- Audio feature analysis for music categorization
- Device selection
- Volume control

## Tools Provided

| Tool | Description | Parameters |
|------|-------------|------------|
| `spotify_play` | Resume playback | - |
| `spotify_pause` | Pause playback | - |
| `spotify_skip_next` | Skip to next track | - |
| `spotify_skip_previous` | Skip to previous track | - |
| `spotify_get_playback_state` | Get current playback state | - |
| `spotify_set_playlist` | Set active playlist | `playlistId` |
| `spotify_search_tracks` | Search for tracks | `query`, `limit` |
| `spotify_get_audio_features` | Get audio features for categorization | `trackId` |
| `spotify_set_volume` | Set playback volume | `volume` (0-100) |

## Configuration

Set the following environment variables:

```bash
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
SPOTIFY_REDIRECT_URI=http://localhost:3000/callback
```

## Usage

```bash
npm run build
npm start
```

## Development

```bash
npm run dev
```

