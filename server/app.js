const express = require('express');
// console.log(express);

const app = express();
const port = 3000;
const web = require('./routes/web');
const connectDB = require('./db/connectdb')
const fileUpload = require('express-fileupload')
const cookieParser = require('cookie-parser')
const cors = require("cors");

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,    // allow credentials (cookies)
    })
);


//token get cookie
app.use(cookieParser())



//connectDB()
connectDB()
app.use(express.json())

//image upload
app.use(fileUpload({
    useTempFiles : true,
    // tempFileDir : '/tmp/'
}));


// app.get('/', (req, res) => {               //routing
//   res.send('Hello World!')
// })


app.use('/api',web); 

app.listen(2000,()=>
{
    console.log("Server running http://localhost:2000")
})