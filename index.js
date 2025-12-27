const path = require('path');
const { app, BrowserWindow, ipcMain } = require('electron');
const Database = require('better-sqlite3');

const dbPath = path.join(__dirname, 'sample.db');
let db;

function getDb() {
  if (!db) {
    db = new Database(dbPath, { readonly: true });
  }
  return db;
}

function fetchTasks() {
  const statement = getDb().prepare('SELECT id, task FROM tasks ORDER BY id ASC');
  return statement.all();
}

function createWindow() {
  const win = new BrowserWindow({
    width: 900,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile('index.html');
}

app.whenReady().then(() => {
  ipcMain.handle('tasks:fetch', () => {
    try {
      return fetchTasks();
    } catch (err) {
      console.error('Failed to read tasks from database', err);
      throw err;
    }
  });

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('before-quit', () => {
  if (db) {
    db.close();
    db = null;
  }
});
