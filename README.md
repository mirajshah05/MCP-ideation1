# MBeat - Intelligent Music Orchestration for Developers

MBeat is a VS Code/Cursor extension that creates an intelligent music experience by orchestrating Spotify playback based on your calendar, coding activity, and AI interactions.

## 🎵 Features

- **Smart Calendar Integration**: Automatically pauses music during meetings and resumes during free time
- **IDE Activity Detection**: Plays focus music when you're coding, calm music when reading
- **AI Chat Awareness**: Adjusts music based on AI assistant interactions
- **ML-Powered Categorization**: Intelligently selects music based on mood and energy levels
- **Seamless Spotify Control**: Full playback control integrated into your IDE

## 🏗️ Architecture

MBeat is built with a hexagonal (ports & adapters) architecture using a monorepo structure:

```
mbeat/
├── packages/
│   ├── extension/          # VS Code extension
│   ├── mcp-spotify/        # Spotify MCP server
│   ├── mcp-outlook/        # Outlook Calendar MCP server
│   ├── mcp-ide-monitor/    # IDE activity MCP server
│   └── shared/             # Shared utilities
└── docs/                   # Documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0
- Spotify Premium account
- Microsoft 365 account (for Outlook Calendar)

### Installation

```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Run in development mode
npm run dev:extension
```

## 📦 Packages

- **@mbeat/extension**: Main VS Code extension with UI and orchestration logic
- **@mbeat/mcp-spotify**: MCP server for Spotify integration
- **@mbeat/mcp-outlook**: MCP server for Outlook Calendar integration
- **@mbeat/mcp-ide-monitor**: MCP server for IDE activity tracking
- **@mbeat/shared**: Shared types and utilities

## 🧪 Development

```bash
# Install dependencies
npm install

# Build all packages
npm run build

# Run tests
npm run test

# Clean build artifacts
npm run clean
```

## 📚 Documentation

See the [docs](./docs/) folder for detailed documentation:

- [Architecture](./docs/ARCHITECTURE.md)
- [MCP Integration](./docs/MCP_INTEGRATION.md)
- [Music Intelligence](./docs/MUSIC_INTELLIGENCE.md)
- [Development Guide](./docs/DEVELOPMENT.md)

## 🤝 Contributing

This is currently a hobby project. Contributions, issues, and feature requests are welcome!

## 📝 License

MIT

## 🔗 Links

- [Spotify Web API](https://developer.spotify.com/documentation/web-api)
- [Microsoft Graph API](https://docs.microsoft.com/en-us/graph/)
- [Model Context Protocol](https://modelcontextprotocol.io)

