import express from 'express'
import {connection}  from "./db.js"
const app = express()
const db = connection()
const port = 3000



app.get("/home",async (req,res,next)=>{
    res.status(200).json({message :"HELLO MAN"})
})
app.use(express.json())
 //Sign Up
app.post("/signup",async(req,res,next)=>{
try {
    
    const { fisrt_name , last_name , email ,password} = req.body
    const [users] =await db.execute('SELECT * FROM users WHERE email = ?',[email])
        if(users.length>0){
            return res.status(400).json({message:"EMAIL ALREADY EXASITE"})
        }
        const [result] = await db.execute('INSERT INTO users (fisrt_name , last_name , email , password) VALUES(?,?,?,?)',
        [fisrt_name,last_name,email,password])
        res.status(201).json({message:"user created" })

} catch (error) {
    console.log(error.message??error);
    
    res.status(500).json({message:"server is error"})
}

})


//sign in

app.post("/signin",async(req,res,next)=>{

   try {
    const {email , password} = req.body
    if(!email || !password){
        return res.status(409).json({message:"user not found"})
    }

    const [users] = await db.execute('SELECT * FROM users WHERE email = ?',[email])
    if(users.length===0 ||users[0].password !== password){
        return res.status(400).json({message:"error email or password"})
    }
     
    res.status(200).json({message:"sign in sucessfully"})

   } catch (error) {
    if(error){
    
        res.status(500).json({message:"server is error", data : error.message})
    }
   } 
    
})




app.patch("/update/:id",async(req,res,next)=>{
  try {
      const {id} = req.params
      const{fisrt_name , last_name} = req.body
      if(!fisrt_name ||!last_name){
        res.status(400).json({message:"send both names"})
      }
      const [result] = await db.execute('UPDATE users SET fisrt_name = ? , last_name = ? WHERE id = ? '
        ,[fisrt_name,last_name,id])


        if(result.affectedRows === 0 ){
           return res.status(409).json({message:"user not found"})
        }
        res.status(200).json({message:"Update sucessfully"})

  } catch (error) {
    if (error) {
       return res.status(500).json({message:"server is error", data : error.message})
    }
  }
    

})


app.delete("/delete/:id",async(req,res,next)=>{
 try {
    const {id} = req.params
    const [users] = await db.execute('SELECT * FROM users WHERE id = ?', [id])
    if(users.length===0){
      return  res.status(400).json({message:"user not found"})
    }
     await db.execute('DELETE FROM users WHERE id =?',[id])
     res.status(200).json({message:"DELETED Sucessfully"})
 } catch (error) {
    if (error) {
        return res.status(500).json({message:"server is error", data : error.message})
    }
 }

})

app.listen(port ,()=>{
    console.log("server is running on port ",port);
    
})
