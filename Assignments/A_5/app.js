const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.urlencoded({ 'extended' : true }));
app.use(express.static('public'));

app.post('/submit', function(req, res){
  res.send("name: " + req.body.name + "<br>email: " + req.body.email + "<br>comment: " + req.body.comment);
});

app.listen(8080, function(){
    console.log('Express started. Press Ctrl-c to quit.');
});
