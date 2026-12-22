const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

// Let the audio engine start without waiting for a click inside the window.
app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  let win;
  app.on('second-instance', () => {
    if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
  });

  function createWindow() {
    win = new BrowserWindow({
      width: 1500,
      height: 960,
      minWidth: 980,
      minHeight: 640,
      backgroundColor: '#07060d',
      title: 'Hush: Spatial ASMR Studio',
      icon: path.join(__dirname, 'build', 'icon.png'),
      autoHideMenuBar: true,
      show: false,
      webPreferences: {
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        backgroundThrottling: false // keep audio and visuals smooth if the window is covered
      }
    });
    win.once('ready-to-show', () => win.show());
    win.loadFile(path.join(__dirname, 'index.html'));

    // Never navigate away from the app; open any external link in the default browser.
    win.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https:\/\//.test(url)) shell.openExternal(url);
      return { action: 'deny' };
    });
    win.webContents.on('will-navigate', (e) => e.preventDefault());
    win.on('closed', () => { win = null; });
  }

  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
