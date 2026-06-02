require('dotenv').config()
const express=require('express')
const app=express();

const port=4099;

app.get('/',(req,res)=>{
    res.send('Harry')
})

app.get('/insta',(req,res)=>{
    res.send('Harry Instagram')
})

app.listen(process.env.PORT,()=>{
    console.log(`Listening in port ${port}`)
})