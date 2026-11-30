import http from "http";

const server = http.createServer((req, res) => {

    console.log("HTTP request:", req.url);

    console.log(
        "TCP remote port:",
        req.socket.remotePort
    );

    res.end("Hello");
});

server.listen(3003, () => {
    console.log("Server running");
});