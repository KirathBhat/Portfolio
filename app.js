const express = require('express');
const path = require('path');
const app = express();
const port = 80;
const http = require('http');
const fs = require('fs');


//Initialize the app

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use('/static', express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded(extended=true));

//Endpoints

app.get("/", (req, res)=>{
    const params = { }
    res.status(200).render('home.pug', params)
});

//app.use((req, res) => {
//    res.status(404).render('404.pug', { url: req.originalUrl });
//});

//Port

app.listen(port, ()=>{
    console.log(`Server is running on port ${port}`);
});
