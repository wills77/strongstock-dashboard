const { app, BrowserWindow, protocol, net } = require('electron');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

protocol.registerSchemesAsPrivileged([
  { scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } },
]);

function createWindow() {
  const window = new BrowserWindow({
    title: 'Strongstock',
    width: 1440,
    height: 960,
    minWidth: 820,
    minHeight: 620,
    show: false,
    autoHideMenuBar: true,
    icon: path.join(app.getAppPath(), 'build', 'icon.ico'),
    backgroundColor: '#f6f7f4',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  window.once('ready-to-show', () => window.show());
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event, destination) => {
    if (!destination.startsWith('app://strongstock/')) event.preventDefault();
  });
  window.loadURL('app://strongstock/index.html');
}

app.whenReady().then(() => {
  const appRoot = app.getAppPath();
  protocol.handle('app', (request) => {
    const url = new URL(request.url);
    if (url.hostname !== 'strongstock') return new Response('Not found', { status: 404 });

    const relativePath = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const assetPath = path.resolve(appRoot, relativePath);
    if (!assetPath.startsWith(`${appRoot}${path.sep}`)) return new Response('Not found', { status: 404 });
    return net.fetch(pathToFileURL(assetPath).toString());
  });

  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

