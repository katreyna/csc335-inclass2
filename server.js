const http = require('http');
const fs = require('fs');
const url = require('url');

//call back function
serveStatic = function (req, res) {
	let fileName = '.' + url.parse(req.url).pathname;
	fs.readFile('./image5.jpg',function (err, content){ 
	if (err) { 
		res.writeHead(200, {'Content-Type': 'text/plain' });
		res.write('Error 404: Resource Not Found');
		res.end(); 
	}
	else {
		res.writeHead(200, {'Content-Type': 'image/jpg' });
		res.write(content); 
		res.end();
	}
});
}
 
const myserver = http.createServer(serveStatic); //create a server object
myserver.listen(80, function() {console.log("Listening on port 80" )}); 

