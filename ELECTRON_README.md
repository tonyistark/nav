# Voltron - Electron Desktop Application

This is the Electron desktop version of the Dealer Navigator application, branded as **Voltron**.

## Development

### Run in Development Mode

To run the Electron app in development mode with hot reload:

```bash
npm run electron:dev
```

This will:
1. Start the Vite dev server on port 3000
2. Wait for the server to be ready
3. Launch the Electron app

### Run Vite Only (Web Version)

```bash
npm run dev
```

### Run Electron Only (after Vite is running)

```bash
npm run electron
```

## Building

### Build for Production

To build the Electron app for your current platform:

```bash
npm run electron:build
```

This will:
1. Build the React app using Vite
2. Package it with Electron Builder

The built application will be in the `release` folder.

### Platform-Specific Builds

- **macOS**: Creates `.dmg` and `.zip` files
- **Windows**: Creates `.exe` installer and portable version
- **Linux**: Creates `.AppImage` and `.deb` packages

## Application Details

- **App Name**: Voltron
- **App ID**: com.voltron.app
- **Main Process**: `electron/main.js`
- **Preload Script**: `electron/preload.js`

## File Structure

```
DNavigator/
├── electron/
│   ├── main.js       # Electron main process
│   └── preload.js    # Preload script for security
├── src/              # React application source
├── dist/             # Built React app (generated)
├── release/          # Built Electron apps (generated)
└── package.json      # Updated with Electron config
```

## Notes

- The app runs on port 3000 in development
- Window size: 1400x900
- Background color matches the app theme: #f4f3f0
- DevTools are enabled in development mode
