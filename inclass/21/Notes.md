# Custom Elements

Custom elements let developers define their own HTML tags with JavaScript. This lesson keeps the first component small: a neutral `<user-card>` that displays a profile photo, a name, and a short description.

### Custom Element Names

Custom element names must contain a hyphen, such as `<user-card>`. The hyphen prevents collisions with built-in HTML elements.

There are two broad categories:

- **Autonomous custom elements** extend `HTMLElement` and use their own tag name, such as `<user-card>`.
- **Customized built-in elements** extend an existing element, such as a custom button. Mention these conceptually, but keep the demo focused on autonomous custom elements.

### Templates and Shadow DOM

A `<template>` stores markup the browser does not render immediately. JavaScript can clone the template and place the copy inside a component.

Shadow DOM gives the component an internal DOM tree. In this lesson, students use `this.attachShadow({ mode: 'open' })`, clone the template, and append the clone to the shadow root.

### Attributes and Slots

Attributes are useful for simple string configuration, such as the avatar image path.

Slots let the page provide light-DOM content for the component to display. The demo uses:

- a named `name` slot
- a named `description` slot
- fallback text when no slotted content is provided

### Constructor Boundary

The constructor should focus on creating the component's initial internal structure. Work that depends on the element being connected to the document belongs in a later lifecycle lesson.

Useful references:

- <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements" target="_blank">Using Custom Elements</a>
- <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM" target="_blank">Using the Shadow DOM</a>
- <a href="https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_templates_and_slots" target="_blank">Using Templates and Slots</a>

----

## Our `<user-card>`

The first approach of setting the `<img>` attributes in the `constructor()` function worked well for any `<user-card>` that was *declaratively* placed in our DOM by the HTML. But it didn't work for a *programmatically* inserted `<user-card>`.

![alt text](image.png)

The trick is to use the `observedAttributes` and `attributedChangedCallback` to do the rendering of the images *after* the custom element has been appended to the DOM.

![alt text](image-1.png)