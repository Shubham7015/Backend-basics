const cookieParser = require('cookie-parser');
const express = require('express');
const userModel = require('./models/user') ;
const bcrypt = require('bcrypt') ;
const jwt = require('jsonwebtoken') ;

const app = express() ;
const path = require('path') ;

app.set("view engine", "ejs") ;
app.use(express.json()) ;
app.use(express.urlencoded({ extended: true })) ;
app.use(express.static(path.join(__dirname, "public"))) ;
app.use(cookieParser()) ;

app.get("/", (req, res) => {
    res.render("index") ;
})

app.post('/create', async(req,res)=>{
    const{username,email,password,age} = req.body ;

    bcrypt.genSalt(10,(err,salt)=>{
        bcrypt.hash(password,salt,async(err,hash)=>{
            const createdUser = await userModel.create({username,email,password:hash,age}) ;
           
          const token = jwt.sign({email},"secretkey") ;

          res.cookie("token",token) ;
          res.send(createdUser) ;
        })
    })

})

app.get('/login',async(req,res)=>{
    res.render("login") ;
})

app.post('/login',async(req,res)=>{
    const{email,password} = req.body ;
    const user = await userModel.findOne({email}) ;
    if(!user){
        return res.send("User not found") ;
    }
    bcrypt.compare(password,user.password,(err,result)=>{
        if(result){
            const token = jwt.sign({email},"secretkey") ;
            res.cookie("token",token) ;
            res.send(user) ;
        }
        else{
            res.send("Invalid password") ;
        }
    })
})

app.get('/logout',(req,res)=>{
    res.cookie('token',"") ;
    res.redirect("/") ;
})
app.listen(3000, () => {
    console.log("Server is running on port 3000") ;
})