# Electron SQLite demo

Sample project to help solve the `NODE_MODULE_VERSION` error:

```
Error occurred in handler for 'tasks:fetch': Error: The module '/private/tmp/electron-demo/node_modules/better-sqlite3/build/Release/better_sqlite3.node'
was compiled against a different Node.js version using
NODE_MODULE_VERSION 137. This version of Node.js requires
NODE_MODULE_VERSION 140. Please try re-compiling or re-installing
the module (for instance, using `npm rebuild` or `npm install`).
```

Desktop sample that uses Electron and `better-sqlite3` (compiled) to read tasks from the bundled `sample.db` (`CREATE TABLE tasks (id int, task text);`).

## Prerequisites
- [mise](https://mise.jdx.dev) installed

## Setup
```bash
# install toolchain from .mise.toml (Node 24)
mise install

# install JS dependencies
npm install
```

## Recompile with electron

This is the line that solves the incompatibility error:

```bash
./node_modules/.bin/electron-rebuild
```

## Run
```bash
npm start
```
An Electron window will open and list tasks from `sample.db`. Update the DB and restart the app to see changes.
