const mongoose = require ('mongoose');
  const connectDB = async()=>{
    const Live_url ="mongodb+srv://Sachin12:Sachin1234@cluster1.phzpltf.mongodb.net/?retryWrites=true&w=majority&appName=Cluster1"
  
   mongoose.connect(Live_url)
   .then(()=> 
    {
    console.log('Database  Connection Successful')
   })
   .catch((error)=>
   {
    console.log(error)
   })
  }
module.exports = connectDB