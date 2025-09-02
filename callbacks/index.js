import http from 'http';

const server = http.createServer( (req,res) => {
    console.log(req, "req body");
    res.writeHead(200, {"Content-Type" : "text/plain"});
    res.end("Home page");
})

const port = 4000;

server.listen(port, () => {
    console.log(`server is running on port ${port}`);
})