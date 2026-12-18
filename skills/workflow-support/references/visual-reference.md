# Workspace visual reference

Open the full-size images in each column during discovery. These are synthetic examples, not evidence that a host feature works. Use the [screen contract](screens.md) for interaction, states, accessibility and behaviour that still images cannot convey. If image inspection is unavailable, use the text contract and report the visual gap.

| View | Desktop | Phone | What to preserve |
|---|---|---|---|
| Cases | [1100 px](../assets/case-1100.png) | [390 px](../assets/case-390.png) | List and detail hierarchy, returning review above the connected process and activity. |
| Decision branches | [1100 px](../assets/dispatch-1100.png) | [390 px](../assets/dispatch-390.png) | Same case before and after approval. Each alternative belongs to its deciding visit. |
| Both reviews active | [1100 px](../assets/parallel-active-1100.png) | [390 px](../assets/parallel-active-390.png) | Two current steps, one in each lane. |
| One review complete | [1100 px](../assets/parallel-1100.png) | [390 px](../assets/parallel-390.png) | Legal corrects its private appendix only. Finance checks unchanged payment details. Stack lanes on phones. A change to the common proposal instead starts fresh reviews after the join. |
| Workflows | [1100 px](../assets/definitions-1100.png) | [390 px](../assets/definitions-390.png) | Separate draft preview, publication and case start. Include the authorized map beneath the controls. |
| Chat | [1100 px](../assets/chat-1100.png) | [390 px](../assets/chat-390.png) | Bound confirmation, edit and cancel. This detail shows the card only; retain the authorized process below it. |

## Current step markers

Use a steady blue dot and bold title for each current step, without a visible “Here” prefix. Only the soft halo expands and fades. These static images show one frame. Completion replaces the dot with a green tick; future steps and side exits stay hollow. Keep the actual status visible: a current wait is not proof a worker is running.

Give each lane its own step list with `aria-current="step"` on the current item. Expose completed and pending states in accessible text. Hide decorative markers from screen readers. Adapt colours to the host. Example CSS for the marker itself:

```css
.workflow-dot {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: #2259bd;
  box-shadow: 0 0 0 4px #2259bd24;
}

@media (prefers-reduced-motion: no-preference) {
  [aria-current="step"] > .workflow-dot {
    animation: workflow-pulse 2.8s ease-out infinite;
  }
}

@keyframes workflow-pulse {
  from { box-shadow: 0 0 0 0 #2259bd55; }
  to   { box-shadow: 0 0 0 12px #2259bd00; }
}
```

Use the host’s motion control or provide a way to disable the pulse. Keep the filled dot and static halo when motion is off.
