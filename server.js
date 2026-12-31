const http = require("http");
const crypto = require("crypto");
const records = [];

function newCode() {
    return String(crypto.randomInt(100000, 1000000));
}
let code = newCode();
setInterval(function () { code = newCode(); }, 15000);

http.createServer(function (request, response) {
    response.setHeader("Access-Control-Allow-Origin", "*");
    const url = new URL(request.url, "http://localhost:3000");
    if (url.pathname === "/code") return response.end(code);

    const roll = url.searchParams.get("roll");
    if (url.searchParams.get("code") !== code) return response.end("Wrong or expired code");
    if (records.includes(roll)) return response.end(roll + " is already marked");
    records.push(roll);
    response.end(roll + " marked present");
}).listen(3000, function () {
    console.log("Server running on port 3000");
});