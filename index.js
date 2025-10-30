const express= require('express')
const app = express()
const connectDB = require('./config/db')
const product = require('./model/productModel')

app.use(express.static('public/'))
app.use(express.urlencoded({extended:true}))
app.set('view engine', 'ejs');


app.get('/',(req,res)=>{
   res.render('form.ejs')
})

app.post('/saveForm',async(req,res)=>{

    try{
       const result = new product(req.body)
       await result.save()

       console.log("Data Insert Sucessfully")

     res.redirect('/productdata')
    }
    catch(err){
        console.log("data Insert Failed", err)

    }
})


app.get('/productdata',async(req,res)=>{

    try{

        const result = await product.find()

        const obj = {data:result}
        res.render('product.ejs',obj)
    }
    catch(err){

    }
})

const PORT = 3000

app.listen(PORT,()=>{
    console.log(`Server is Running:${PORT}`)
})