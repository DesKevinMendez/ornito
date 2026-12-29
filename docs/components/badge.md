# Badge

Small status label with slightly rounded corners.

| Prop | Type | Required | Default |
| --- | --- | --- | --- |
| `variant` | `BadgeVariant` (see below) | Yes* | `'neutral'` |
| `text` | `'xs' \| 'sm' \| 'base'` | No | `'base'` — controls font size |

\* Marked required by the type, but `withDefaults` supplies `'neutral'` if omitted.

### Variants (`BadgeVariant`)

- `success` — green background/text. Active, confirmed, completed states.
- `warning` — amber background/text. Pending, needs-attention states.
- `danger` — red background/text. Errors, inactive, blocked states.
- `info` — blue background/text (secondary palette). Neutral informational states.
- `neutral` — gray background/text. Default fallback.

```vue
<Badge variant="success">Active</Badge>
<Badge variant="danger" text="sm">Suspended</Badge>
```

### Color variables

| Element | Variables |
| --- | --- |
| Neutral variant | `--ds-color-badge-neutral-bg-{light|dark}`, `--ds-color-badge-neutral-text-{light|dark}` |
