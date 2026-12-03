# Lesson 23 - Custom Element Lifecycle

- Attach a custom element to the DOM - browser `connectedCallback()` on our custom element
- Remove a custom element from the DOM - browser calls `disconnectedCallback()` on our custom element
- Whenever attributes are changed on our custom element, if the attribute is in the `observeredAttributes` array, then the browser calls `attributeChangedCallback()` on our custom element


