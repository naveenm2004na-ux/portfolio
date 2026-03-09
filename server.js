const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.json());

// Get profile data
app.get("/api/profile", (req, res) => {

  fs.readFile("data.json","utf8",(err,data)=>{

    if(err){
      return res.status(500).send("Error reading data");
    }

    res.json(JSON.parse(data));

  });

});

// Save contact messages
app.post("/api/contact",(req,res)=>{

  const newMessage = req.body;

  fs.readFile("contact.json","utf8",(err,data)=>{

    let messages=[];

    if(!err && data){
      messages = JSON.parse(data);
    }

    messages.push(newMessage);

    fs.writeFile("contact.json",JSON.stringify(messages,null,2),(err)=>{

      if(err){
        return res.status(500).send("Error saving message");
      }

      res.json({message:"Message stored successfully"});

    });

  });

});

app.listen(PORT,()=>{

  console.log("Server running on http://localhost:3000");

});