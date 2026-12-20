# AlertJS

Zero-dependency alerts, confirms, prompts and toasts for the browser. One class, `AlErt`,
no build step, no runtime dependencies.

## Features

- Promise-based `fire()` that resolves with `{ isConfirmed, isDenied, isDismissed, dismiss, value }`
- Confirm, deny and cancel buttons, with `preConfirm` / `preDeny` hooks
- Text, HTML and image dialogs, custom icons and custom classes
- Input dialogs with `inputValidator` and inline validation messages
- Toast notifications and the `success` / `error` / `warning` / `info` / `question` helpers
- Automatic right-to-left layout for Arabic, Persian and Hebrew
- Automatic dark mode via `prefers-color-scheme`
- Keyboard handling, focus trapping and a dialog queue

## Install

Copy `index.js` into your project, or load it directly:

```html
<script src="index.js"></script>
<script>
  const alerts = new AlErt();
</script>
```

## Usage

```js
const alerts = new AlErt();

// Confirm
const result = await alerts.fire({
  title: 'Delete this file?',
  text: 'This cannot be undone.',
  icon: 'warning',
  showCancelButton: true,
  confirmButtonText: 'Delete',
});
if (result.isConfirmed) deleteFile();

// Prompt with validation
const name = await alerts.input({
  title: 'Your name',
  inputValidator: (value) => (value ? null : 'Please type a name'),
});

// Toast
await alerts.toast({ title: 'Copied to clipboard' });
```

## API

| Method | Purpose |
|---|---|
| `fire(options)` | Show a dialog and resolve with the result |
| `success` / `error` / `warning` / `info` / `question` | Shorthand dialogs |
| `input(options)` | Dialog with a text field |
| `toast(options)` | Non-blocking notification |
| `show()` / `close()` | Control the current dialog |

## Status

Works in current Chrome, Firefox, Safari and Edge. There is no automated test suite and the
package is not published to npm; treat it as a copy-in library.

## Credits

The API shape is inspired by [SweetAlert2](https://sweetalert2.github.io/),
[Notyf](https://carlosroso.com/notyf/) and [Toastify](https://apvarun.github.io/toastify-js/).
Animations use [animate.css](https://animate.style/) loaded from a CDN (MIT). The
implementation in `index.js` is original.

## License

MIT. See [LICENSE](LICENSE).
