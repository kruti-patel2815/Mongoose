const express = require('express')
const file = express()
const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/Login-Signup')

.then(()=>{
    console.log("connection successful");
})
.catch((error)=>{
    console.log(error);
})


file.set('view engine', 'ejs');

var UC = require('./controller/user1')


file.get('/', UC.pageview)


file.get('/signup', (req, res) => {
    res.render('signup')
})


file.get('/createData', UC.createData)


file.get('/login', UC.loginCheck)


file.get('/dashboard', (req, res) => {
    res.render('dashboard')
})

file.listen(3000)
