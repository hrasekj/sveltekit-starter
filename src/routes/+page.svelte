<script lang="ts">
import { toast } from 'svelte-sonner'
import { HugeiconsIcon } from '@hugeicons/svelte'
import {
  Add01Icon,
  MinusSignIcon,
  Notification03Icon,
  ArrowRight01Icon,
} from '@hugeicons/core-free-icons'
import { Button } from '$lib/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '$lib/components/ui/card'
import ThemeToggle from '$lib/components/demo/ThemeToggle.svelte'

let count = $state(0)

const stack = [
  { label: 'SvelteKit 2', href: 'https://kit.svelte.dev' },
  { label: 'Svelte 5 Runes', href: 'https://svelte.dev' },
  { label: 'TypeScript', href: 'https://www.typescriptlang.org' },
  { label: 'Tailwind CSS 4', href: 'https://tailwindcss.com' },
  { label: 'shadcn-svelte', href: 'https://shadcn-svelte.com' },
  { label: 'HugeIcons', href: 'https://hugeicons.com' },
  { label: 'Biome', href: 'https://biomejs.dev' },
]

function fireToast() {
  if (count === 0) {
    toast.info('Counter is at zero — try incrementing first!')
  } else if (count < 0) {
    toast.error(`Counter is negative: ${count}`)
  } else {
    toast.success(`Counter is at ${count} 🎉`)
  }
}
</script>

<div class="min-h-screen bg-background text-foreground">
  <div class="mx-auto max-w-2xl px-4 py-16 sm:px-6">

    <!-- Header -->
    <header class="mb-12 flex items-start justify-between">
      <div>
        <h1 class="text-3xl font-bold tracking-tight">sveltekit-starter</h1>
        <p class="mt-1 text-sm text-muted-foreground">
          A minimal SvelteKit template — delete this page and start building.
        </p>
      </div>
      <ThemeToggle />
    </header>

    <!-- Counter card -->
    <Card class="mb-6">
      <CardHeader>
        <CardTitle>Interactive Counter</CardTitle>
        <CardDescription>Svelte 5 <code class="font-mono text-xs">$state</code> rune in action.</CardDescription>
      </CardHeader>
      <CardContent>
        <div class="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onclick={() => count--}
            aria-label="Decrement"
          >
            <HugeiconsIcon icon={MinusSignIcon} size={16} strokeWidth={1.5} />
          </Button>

          <span class="w-12 text-center text-3xl font-bold tabular-nums">{count}</span>

          <Button
            variant="outline"
            size="icon"
            onclick={() => count++}
            aria-label="Increment"
          >
            <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={1.5} />
          </Button>

          <Button variant="ghost" onclick={() => (count = 0)} class="ml-2 text-muted-foreground">
            Reset
          </Button>
        </div>
      </CardContent>
    </Card>

    <!-- Toast card -->
    <Card class="mb-6">
      <CardHeader>
        <CardTitle>Toast Notifications</CardTitle>
        <CardDescription>Powered by <code class="font-mono text-xs">svelte-sonner</code> via shadcn-svelte.</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onclick={fireToast}>
          <HugeiconsIcon icon={Notification03Icon} size={16} strokeWidth={1.5} class="mr-2" />
          Fire toast
        </Button>
      </CardContent>
    </Card>

    <!-- Tech stack -->
    <Card class="mb-12">
      <CardHeader>
        <CardTitle>Tech Stack</CardTitle>
        <CardDescription>Everything wired up and ready to go.</CardDescription>
      </CardHeader>
      <CardContent>
        <ul class="flex flex-wrap gap-2">
          {#each stack as { label, href } (label)}
            <li>
              <a
                {href}
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center gap-1 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {label}
                <HugeiconsIcon icon={ArrowRight01Icon} size={10} strokeWidth={1.5} />
              </a>
            </li>
          {/each}
        </ul>
      </CardContent>
    </Card>

    <!-- Footer hint -->
    <p class="text-center text-xs text-muted-foreground">
      Edit <code class="font-mono">src/routes/+page.svelte</code> to get started.
    </p>

  </div>
</div>
