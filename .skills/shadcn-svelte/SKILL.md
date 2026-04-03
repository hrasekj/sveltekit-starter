# shadcn-svelte Skill

## Overview

shadcn-svelte is a collection of copy-paste, open-code UI components for Svelte and SvelteKit. Components are installed directly into the project (not imported from a package) and can be freely modified.

Full API reference: https://www.shadcn-svelte.com/llms.txt

## Project Configuration

This project uses the following shadcn-svelte settings (see `components.json`):

| Option | Value |
|---|---|
| Style | maia |
| Base color | neutral |
| Icon library | HugeIcons |
| TypeScript | true |
| Components alias | `$lib/components/ui` |

## Adding Components

Always use the CLI — never write shadcn-svelte components manually:

```sh
pnpm dlx shadcn-svelte@latest add <component>
```

Examples:

```sh
pnpm dlx shadcn-svelte@latest add card
pnpm dlx shadcn-svelte@latest add table
pnpm dlx shadcn-svelte@latest add badge
pnpm dlx shadcn-svelte@latest add skeleton
pnpm dlx shadcn-svelte@latest add sonner
```

Multiple components at once:

```sh
pnpm dlx shadcn-svelte@latest add card table badge skeleton
```

After every `add` run, format the generated files with Biome:

```sh
pnpm biome format --write src/lib/components/ui/
```

## Importing Components

After adding, import from the `$lib/components/ui` alias:

```ts
import { Card, CardHeader, CardTitle, CardContent } from '$lib/components/ui/card'
import { Badge } from '$lib/components/ui/badge'
import { Skeleton } from '$lib/components/ui/skeleton'
```

## Rules

- **Never edit files in `$lib/components/ui/`** — they are auto-generated and will be overwritten on the next `add` or `update` run
- **Never write shadcn-svelte components by hand** — always use the CLI
- App-specific components go in `$lib/components/dashboard/`, not in `$lib/components/ui/`
- Use `cn()` from `$lib/utils` for conditional classes on shadcn elements

## Icons (HugeIcons)

This project uses HugeIcons as the icon library. Import icons from `@hugeicons/svelte`:

```svelte
<script>
  import { Home01Icon } from '@hugeicons/svelte'
</script>

<Home01Icon size={20} />
```

Browse available icons at: https://hugeicons.com

## Toaster (Sonner)

The `Toaster` component should be mounted once in `+layout.svelte`. Add it via CLI first:

```sh
pnpm dlx shadcn-svelte@latest add sonner
```

Then in `+layout.svelte`:

```svelte
<script>
  import { Toaster } from '$lib/components/ui/sonner'
</script>

<Toaster />
{@render children()}
```

Trigger toasts anywhere with:

```ts
import { toast } from 'svelte-sonner'

toast.error('Something went wrong')
toast.success('Done')
```

## Workflow

1. Check `https://www.shadcn-svelte.com/llms.txt` for the full list of available components and their API
2. Add the component via CLI
3. Run `pnpm biome format --write src/lib/components/ui/` to format generated files
4. Import from `$lib/components/ui/<component>`
5. Compose in app-specific components under `$lib/components/dashboard/`
