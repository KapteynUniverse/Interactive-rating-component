# Frontend Mentor - Interactive rating component

This is a solution to the [Interactive rating component on Frontend Mentor](https://www.frontendmentor.io/challenges/interactive-rating-component-koxpeBUmI). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Select and submit a number rating
- See the "Thank you" card state after submitting a rating
- See hover and focus states for all interactive elements on the page

### Screenshot

| Main State                            | Thank You State                         |
| ------------------------------------- | --------------------------------------- |
| ![](./screenshot/screenshot-main.png) | ![](./screenshot/screenshot-submit.png) |

### Links

[Live Site URL](https://kapteynuniverse.github.io/Interactive-rating-component/)

[Solution URL](https://www.frontendmentor.io/solutions/fourth-challenge-interactive-rating-component-ATueqsHOO5)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- Native HTML Dialog API
- Vanilla JavaScript

### What I learned

While building this project, I improved my understanding of:

- The Dialog element : In this project I used the native <dialog> element to implement the thank-you modal. The dialog element provides built-in functionality for modals without needing external libraries. It can be opened and closed using JavaScript methods:

```
modal.showModal();
modal.close();
```

One major advantage of <dialog> is that it includes a focus trap. Focus trap keeps keyboard focus inside the modal while it is open. This means users navigating with the Tab key cannot accidentally move focus to elements behind the modal.

This is important for accessibility because it ensures:

- Keyboard users stay within the dialog

- Screen readers correctly interpret the modal as the active interface

- Background content is not interactable while the modal is open

The `<dialog>` element handles this behavior automatically when using `showModal()`.

**Detecting clicks outside the dialog**

I also implemented a feature that allows the modal to close when clicking outside of it.

```
modal.addEventListener("click", (e) => {
  const rect = modal.getBoundingClientRect();

  const isInDialog =
    rect.top <= e.clientY &&
    e.clientY <= rect.top + rect.height &&
    rect.left <= e.clientX &&
    e.clientX <= rect.left + rect.width;

  if (!isInDialog) {
    modal.close();
  }
});
```

How it works: `getBoundingClientRect()` retrieves the position and size of the dialog. The script checks if the click coordinates (clientX, clientY) are inside those boundaries. If the click occurs outside the dialog, the modal is closed. This allows users to dismiss the modal by clicking on the backdrop area, improving the overall user experience.

### Useful resources

- [Dialog element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog) : This resource helped me understand how the dialog API works and how to properly open and close modals using `showModal()` and `close()`.

## Author

- Frontend Mentor - [Asilcan Toper](https://www.frontendmentor.io/profile/KapteynUniverse)
