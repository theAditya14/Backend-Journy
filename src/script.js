const express = require('express')
const app = express();
const path = require('path');
const fs = require('fs');
// const { error } = require('console');


app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));   //this is the path of current folder like (project-01) and if path.join(...)  --> public
app.set('view engine', 'ejs'); // ye iss app ko bolta h ki tum ab 'ejs' templates ko allow kar rhe ho or ab tum use kar sakte ho 
app.use(express.urlencoded({ extended: true }));  // jo bhi form se data aye tab usko ye backend ko readable bana deta h 



app.get("/", (req,res)=>{
     fs.readdir('./Files',(err,files)=>{
        // console.log(files)
        res.render("index", {files:files})
        
     })

   

})


app.post('/create',(req,res) =>{
 try{
    if(req.body.title.length >0){

        fs.writeFile(`./Files/${req.body.title.split(' ').join('')}.txt`, req.body.discription, (err)=>{
           console.log(err)
           res.redirect('/')
         

        })
    } else{
        res.send("Pleas write in task!")
    console.log("first create you file name Title");
    
    }


 } catch(error){
         console.log(error)
 }
   
 
})

app.get('/file/:filename', (req,res) =>{
    fs.readFile(`./Files/${req.params.filename}`, 'utf-8', (error,fileData) =>{
        // res.redirect('show');
        // console.log(fileData)
           res.render('show', {filename:req.params.filename, fileData:fileData})
    
    })
})


app.get('/edit/:filename',(req,res) =>{
    res.render('edit',{prev:req.params.filename})

// console.log(req.body.newName)
})

app.post('/edit',(req,res)=>{
   
    fs.rename(`./Files/${req.body.title}`,`./Files/${req.body.newName}`,(err)=>{
        console.log(err)
      
    })
})



//for delete file
app.delete('/delete/:filename',(req,res)=>{
    fs.unlink(`./Files/${req.params.filename}`,(err)=>{
      if(err){
        if(err.code === 'ENOENT'){
            return res.status(404).json({message:'File note found'});
     }
     return res.status(500).json({message:'could not delete file', error: err.message})
      }
      res.status(200).json({message:"File deleted succesful"})
        console.log(req.params.filename)
        console.log( 'delete succesfuly',req.params.filename)

        // res.send("delete successfully")

    })
})


app.listen(3000,()=>{
    console.log("This app is running of 3000")
})




