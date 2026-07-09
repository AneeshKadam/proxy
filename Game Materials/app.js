// Initialize the Controller and route compiled assets
const { ScramjetController } = $scramjetLoadController();
const scramjet = new ScramjetController({
  files: {
    wasm: "/scram/scramjet.wasm.wasm",
    all: "/scram/scramjet.all.js",
    sync: "/scram/scramjet.sync.js",
  }
});

scramjet.init();

// Register the network intercepting Service Worker file
navigator.serviceWorker.register("/sw.js");

// Connect BareMux network pathways
const connection = new BareMux.BareMuxConnection("/baremux/worker.js");

// Bind your chosen packet transport layer to the worker connection
// Example using Wisp:
// connection.setTransport("/baremux/wisp.js", [{ wisp: "wss://://example.com" }]);
