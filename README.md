# Reactor (react native test project)

React test project. This is a simple project for trying out react native development.

This was written using node v24.11.0 and npm. To run, try the following:

```
npm start
```

## Setup

```
npm i
```

## Build Steps

### Initialization

```
npm install -g eas-cli
```

### Android

```
# Update build version
npx eas build:version:set
npx eas build -p android

# Then go to https://play.google.com/console/u/0/developers
```

## Node version

This project expects to be run with node `24.11.0` or higher.
