<div align="center">

<img src="logo.png" alt="postcli" width="80" />

# PostCLI

Publishing skills for AI agents. One CLI, every platform.

[![npm](https://img.shields.io/npm/v/@postcli/cli)](https://www.npmjs.com/package/@postcli/cli)
[![license](https://img.shields.io/github/license/postcli/cli)](LICENSE)
[![node](https://img.shields.io/node/v/@postcli/cli)](package.json)

</div>

## Install

```bash
npm install -g @postcli/substack
```

This automatically installs `@postcli/cli` as a peer dependency. The `postcli` command becomes available globally.

## Usage

```bash
postcli <platform> <command> [options]
```

### Example with Substack

```bash
postcli substack auth login
postcli substack posts list --limit 5
postcli substack notes publish "Hello from the terminal"
postcli substack profile me
```

## MCP Server

Start an MCP server for any installed platform:

```bash
postcli --mcp substack
```

### Claude Code

```json
{
  "mcpServers": {
    "substack": {
      "command": "postcli",
      "args": ["--mcp", "substack"]
    }
  }
}
```

### Claude Desktop

```json
{
  "mcpServers": {
    "substack": {
      "command": "postcli",
      "args": ["--mcp", "substack"]
    }
  }
}
```

## Plugins

| Plugin | Platform | Status |
|--------|----------|--------|
| [@postcli/substack](https://github.com/postcli/substack) | Substack | Available |
| @postcli/medium | Medium | Planned |
| @postcli/linkedin | LinkedIn | Planned |
| @postcli/ghost | Ghost | Planned |
| @postcli/wordpress | WordPress | Planned |
| @postcli/hashnode | Hashnode | Planned |
| @postcli/devto | DEV.to | Planned |

## Creating a Plugin

A PostCLI plugin exports two things:

```typescript
import { Command } from 'commander';

// Register CLI subcommands under the platform name
export function registerCommands(program: Command): void {
  const platform = new Command('myplatform')
    .description('My platform description');

  platform.command('hello')
    .action(() => console.log('Hello from my plugin!'));

  program.addCommand(platform);
}

// Optional: MCP server for AI agent integration
export async function startMcpServer(): Promise<void> {
  // Start your MCP server with stdio transport
}
```

Set your package's main export to point to this file, and `@postcli/cli` will discover it automatically.

## License

[AGPL-3.0](LICENSE)
