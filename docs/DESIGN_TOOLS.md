# Portfolio design tools

This repository uses two complementary resources:

- **React Bits** supplies copy-in animated React components. Installed source
  lives in this repository and is adapted to the existing design system.
- **MotionSites Studio** is an external design-reference MCP service. It lets
  an AI coding agent search motion-first website references and retrieve the
  selected design prompt/source. It is not an npm dependency and does not
  replace this Next.js app.

## React Bits

The React Bits registry is registered in the root `components.json`:

```json
{
  "registries": {
    "@react-bits": "https://reactbits.dev/r/{name}.json"
  }
}
```

The project is TypeScript + Tailwind. For future additions, browse a component,
choose its `TS-TW` flavor, and install it from the repository root:

```bash
npx shadcn@latest add @react-bits/<ComponentName>-TS-TW
```

The portfolio has a hand-maintained Tailwind 3 theme. Do not run `shadcn init`
over this project or replace `app/globals.css`: the registry is already
configured, and existing design tokens remain the source of truth. Review
each component's dependencies before adding it. Prefer lightweight components
that complement the current Framer Motion setup instead of adding overlapping
animation runtimes.

### Installed component

- `components/ui/SpotlightCard.tsx` — adapted from React Bits and used by
  Selected Work cards. It uses the portfolio's `--surface`, `--border`,
  `--elevate-2` and `--accent` tokens, so it follows the existing light/dark
  themes without another theme provider.
- No new npm dependency is needed for SpotlightCard.

React Bits is licensed under MIT + Commons Clause. The copyright and complete
license notice for the vendored component is in `THIRD_PARTY_NOTICES.md`.
The code can be used in an application or website, including commercially,
but the component itself cannot be sold, sublicensed or redistributed as a
standalone or bundled component library.

## MotionSites Studio MCP

A project-scoped Codex MCP entry is present in `.codex/config.toml`:

```toml
[mcp_servers.motionsites]
url = "https://studio.motionsites.ai/api/mcp"
enabled = true
default_tools_approval_mode = "prompt"
```

The endpoint uses an OAuth authorization flow; it does not need an API key.
The connection has not been authenticated from this repository change.

### Connect in ChatGPT desktop / Codex

1. Open this repository as a trusted project in the ChatGPT desktop app,
   Codex CLI or Codex IDE extension.
2. The project-scoped MCP server should appear as `motionsites`. If it does
   not, open **Settings → MCP servers → Add server**.
3. Choose **Streamable HTTP** and use
   `https://studio.motionsites.ai/api/mcp`.
4. Save/restart the connection and select **Authenticate** when prompted.
5. Sign in to MotionSites Studio and approve the connection.
6. Confirm the server appears in the MCP server list or `/mcp`.

For Codex CLI, from the repository root:

```bash
codex mcp list
codex mcp login motionsites
```

The project entry is approval-gated. Review tool calls before allowing them to
create or modify anything in MotionSites Studio.

**ChatGPT web limitation:** ChatGPT web does not automatically read local
`.codex/config.toml` files. It uses installed apps/plugins for remote MCP
tools. The repository configuration is for the ChatGPT desktop app, Codex CLI
and Codex IDE extension, which share the Codex MCP configuration. If you only
use ChatGPT in a browser, this local MCP entry will not appear there
automatically.

### What MotionSites provides

MotionSites advertises a free-to-connect MCP endpoint and a library of
premium design prompts; access to full design assets depends on the account
plan. The MCP itself does not install website code into this repository. Use
it to research references, select a visual direction, then implement only the
approved elements in this Next.js codebase.

Official setup: https://motionsites.ai/mcp
Official MCP endpoint: https://studio.motionsites.ai/api/mcp
