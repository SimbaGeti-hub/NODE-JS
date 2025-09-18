//these first two lines at top must exist in every routes file you create
const express = require('express');
const router = express.Router();
const path = require("path");

// syntax of a route
//router.METHOD(PATH, HANDLER);     the method can be any http method you want to use, the path is the page you want to access, the handler includes the res, req, callback or whatever information your putting
//this is routing, these can be called a path to something or an end point
router.get('/home', (req, res) => { 
  res.send('Homepage! Hello world.');
});

router.get('/about', (req, res) => { 
  res.send('About page. Nice.');
});

router.get('/simba', (req, res) => { 
  res.send("This is Simba's page. fantastic.");
});

router.post('/jackie', (req, res) => { 
  res.send("This is jackie's page. fantastic.");
});

router.put('/rose', (req, res) => { 
  res.send("This is Rose's page. fantastic.");
});

router.delete('/joyce', (req, res) => { 
  res.send("This is Joyce's page. fantastic.");
});




//path parameters and query strings

router.get('/pathparams/:username',(req, res) => {
  res.send('This is the username '+ req.params.username);
});


//QUERY STRINGS
router.get('/students', (req, res) => {
  res.send('This is '+ req.query.name + ' from cohort ' + req.query.cohort + ' class of ' + req.query.class);
})




//SERVING HTML FILES
router.get('/', (req, res) => { 
  res.sendFile(__dirname + "/html/index.html");    //this is where we specify the file we are connection to or the file we want to access
});

//we are getting the form or registration page
router.get('/registeruser', (req, res) => { 
  res.sendFile(__dirname + "/html/form.html");    //this is where we specify the file we are connection to or the file we want to access
});

//this is the post route where we put the logic where the data that will come from the form will be handled
// router.post('/registeruser', (req, res) => { //the post name give here should be the same as the one from the form when you will get information
//   console.log(message sent) //this is the message that will appear in console when someone hits the submit button
// });

router.post('/registeruser', (req, res) => { //the post name give here should be the same as the one from the form when you will get information
  console.log(req.body)   //this tell it to get every information thats coming from the body
});

//creating routes for capturing html files, And we create two routes because the first route identifies the route and the second route captures the data
router.get('/stock', (req, res) => {
  res.sendFile(path.join(__dirname + '/../html/stock.html'));
});

router.post('/stock', (req, res) => {
  console.log(req.body);
  // res.send("manager data received");
});



//This route must exist in every route file and it should be at the bottom
module.exports = router;