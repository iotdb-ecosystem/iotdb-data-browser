# IoTDB Desktop Manager

A cross-platform desktop application for connecting to Apache IoTDB and
exploring time-series data through its REST APIs.

## Features

- Connect to IoTDB 2.x with the Tree REST v2 or Table REST v1 model.
- Configure the host, REST port, HTTP or HTTPS, credentials, and request timeout.
- Browse databases, Tree devices, Table tables, and object metadata.
- Query and modify data with the SQL console and inspect paginated results.
- Filter displayed data by time.

Enable the IoTDB REST service on the server before connecting. The default REST
port is `18080`. Tree databases use a full path such as `root.factory`; Table
databases use a plain name. Use HTTPS when connecting across an untrusted
network.

## Development

```sh
npm install
npm run start
```

Build a desktop package with `npm run build`.
