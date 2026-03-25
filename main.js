const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1600,
    height: 900,
    title: 'Elemental Forge',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    backgroundColor: '#1a1a2e'
  });

  win.loadFile('index.html');
  win.setMenuBarVisibility(false);

  // Open DevTools in development
  if (process.argv.includes('--dev')) {
    win.webContents.openDevTools();
  }

  // Log renderer errors to console
  win.webContents.on('console-message', (event, level, message) => {
    if (level >= 2) console.error('[Renderer]', message);
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
