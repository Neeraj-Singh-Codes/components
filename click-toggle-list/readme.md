# Click Toggle List

A lightweight interactive list component where clicking on an item
toggles its visual state using a CSS class.

This component demonstrates event delegation by attaching a single
click listener to a parent element and reacting based on the clicked
target.

## Concepts Covered
- Event delegation
- Click events
- `event.target`
- Dynamic class toggling
- DOM traversal and manipulation

## Behavior
- Clicking a list item applies or removes a strike-through style
- State is handled purely through CSS classes

## Notes
The component relies on event bubbling and assumes that the clicked
target supports class manipulation.
