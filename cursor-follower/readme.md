# Mouse Follower

A minimal DOM interaction component where an element follows the user's
mouse movement in real time using `mousemove` events.

The component listens to cursor position updates and dynamically updates
the element’s `top` and `left` CSS properties to mirror mouse movement
across the viewport.

## Concepts Covered
- Mouse events (`mousemove`)
- Event object properties (`layerX`, `layerY`)
- Dynamic DOM style manipulation
- Real-time UI interaction

## Use Case
Built as a micro-experiment to understand how pointer-based events can
drive visual behavior in the browser.

## Notes
This component assumes the target element is positioned using
`position: absolute` or `position: fixed`.
