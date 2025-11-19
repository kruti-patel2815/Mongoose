const express = require('express')
const app = express()
const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/mongoose')

.then(()=>{
    console.log("connection successful");
})
.catch((error)=>{
    console.log(error);
})

var UC = require('./controller/user1')
app.set('view engine', 'ejs');

app.get('/',UC.pageview)

app.get('/createData',UC.createData)

app.get('/deleteData/:id',UC.deleteData)

app.get('/editData/:id', UC.editData)

app.listen(3000)