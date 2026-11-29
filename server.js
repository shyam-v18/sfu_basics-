import http from "http";

const server = http.createServer((req, res) => {
    console.log("Request received:", req.url);

    res.end("Hello");
});

server.listen(3001, () => {
    console.log("Server running on 3000");
});