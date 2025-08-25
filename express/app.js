
import express from "express"


const app=express();

const port=8080;
app.get("/",(req,res)=>{
    res.send("hello global server")
});


app.get("/global",(req,res)=>{
    res.send("hellow server")
});

app.post("/register",(req,res)=>{
    res.send("user registered successfully")
});

app.post("/students/:roll",(req,res)=>{
    res.send("send rollnumber")
});

app.put("/update",(req,res)=>{
    console.log("user updated successfully")

});

app.delete("/delete",(req,res)=>{
    console.log("user deleted successfully")
});


app.listen(port,()=>{
    console.log(`listining to the port`)
});


app.get("/root",(req,res)=>{
    try{
     res.status(200).json({msg:"hello from status code"});
    }catch(error){
        console.log(error);
        res.status(5005).json({msg:error});
    }
});


