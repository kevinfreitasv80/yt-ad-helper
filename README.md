# YouTube Ad Helper

A simple Chrome extension that detects YouTube ads, speeds them up to 16x and automatically clicks the skip button when available.

## Installation

1. Download the latest ZIP from [Releases](../../releases).
2. Extract the ZIP.
3. Open `chrome://extensions`.
4. Enable **Developer mode**.
5. Click **Load unpacked**.
6. Select the extracted folder containing `manifest.json`.

That's it!

## Configuration

You can change the ad playback speed in `src/config.js`:

```js
adPlaybackRate: 16;
```

## Development

Requirements: Node.js and npm.

```bash
npm install
npm run build
```

The compiled extension will be generated in `dist/`.

## Disclaimer

This is an independent project and is not affiliated with YouTube or Google. YouTube updates may break its functionality.

## License

MIT
