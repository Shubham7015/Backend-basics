import express from "express";
const app = express();



app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(function(req,res,next){
    console.log("middleware 1");
    next();
}) ;

app.use((req,res,next)=>{
    console.log("middleware 2");
    next();
})

app.get("/", (req, res) => {
    res.send("hello world");
});

app.listen(3000, () => {
    console.log("server started on port 3000");
});


// how to create routes  

app.get("/about",(req,res)=>{
    res.send("about page");
})

app.get("/contact",(req,res)=>{
    res.send("contact page");
})

app.get("/products",(req,res)=>{
    res.send("products page");
})

app.get("/products/:id",(req,res,next)=>{
    return next(new Error("something went wrong")) ;
}, (req,res,next)=>{
    res.send(`products page ${req.params.id}`);
})

app.use((err,req,res,next)=>{
    console.log(err.message);
    res.status(500).send("error occurred");
})