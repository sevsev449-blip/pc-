var http = require('http');
http.createServer(function (req, res) {
  res.write("I'm alive");
  res.end();
}).listen(5000);

console.log("Keep-alive server is running on port 5000");
