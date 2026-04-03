<script lang="ts">
  import { toggleMode, mode } from 'mode-watcher'
  import { HugeiconsIcon } from '@hugeicons/svelte'
  import { Sun01Icon, Moon02Icon } from '@hugeicons/core-free-icons'
  import { Button } from '$lib/components/ui/button'
</script>

<Button
  variant="ghost"
  size="icon"
  onclick={toggleMode}
  aria-label={mode.current === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
>
  <HugeiconsIcon
    icon={Sun01Icon}
    altIcon={Moon02Icon}
    showAlt={mode.current === 'dark'}
    size={18}
    strokeWidth={1.5}
  />
</Button>
