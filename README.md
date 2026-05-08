# Smart Plant Watering

A simple Node.js + Express + MQTT + Socket.IO project for monitoring soil moisture and controlling a water pump from a web dashboard.

## Features

- Live soil moisture updates from MQTT
- Pump status updates in real time
- Auto / manual mode indicator
- Manual pump control from the browser
- Serves the frontend from the same Node.js server

## Tech Stack

- Node.js
- Express
- MQTT
- Socket.IO
- HTML/CSS/JavaScript

## Project Structure

- `server.js` - Node.js server, MQTT bridge, and API endpoint
- `index.html` - Frontend dashboard
- `package.json` - Project metadata and scripts

## Prerequisites

- Node.js installed
- npm installed
- An MQTT broker account or server

## Install Dependencies

```bash
npm install
```

## Run the Server

```bash
npm start
```

This starts the app on port `3000`.

## Open the App

After starting the server, open:

```text
http://localhost:3000
```

## MQTT Topics Used

### Subscribed topics

- `iot/soil/moisture`
- `iot/pump/status`
- `iot/mode/status`

### Published topic

- `iot/pump/control`

## API Endpoint

### POST `/api/pump`

Sends pump control data to MQTT.

Example body:

```json
{
  "state": "PUMP_ON"
}
```

## Frontend Note

The frontend in `index.html` connects to an ngrok URL.

If you are running locally, update this line:

```js
const SERVER = 'https://your-ngrok-url.ngrok-free.dev';
```

To your current ngrok tunnel URL, or use localhost if needed.

## ngrok

If you want to expose the local server publicly, run:

```bash
ngrok http 3000
```

## Security Note

MQTT credentials are currently hardcoded in `server.js`. It is better to move them to environment variables before deploying or sharing the project.

## License

No license specified.
