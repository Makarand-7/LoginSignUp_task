const express=require('express')
const app= express();

const multer=require('multer')



const Storage =multer.diskStorage({
    destination:'public/uploads/',
    filename:(req,file,cb)=>{
        cb(null,Date.now()+"-"+file.originalname)
    }
})

const upload=multer({storage:Storage})

const bcrypt=require('bcryptjs')

const PORT = 3000;
const HOST = '127.0.0.1'

// middleware

app.use(express.static('public/'))

app.use(express.urlencoded({ extended: true }))




// parse JSON Data
app.use(express.json()); 


// import DB Connection
const connection = require('./config/db');
// connection()

const user=require('./model/user')


app.get('/',(req,res)=>{

    res.render('home.ejs')
    
})

app.get('/login',(req,res)=>{
     res.render('home.ejs')
})


app.get('/register',(req,res)=>{
    res.render('register.ejs')

})

app.get('/dashboard',(req, res) => {
    res.render('dashboard.ejs')
});

app.get('/userProfiles',async(req,res)=>{
    try {
        const data = await user.find();
        res.render('users.ejs', { result: data });  
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading dashboard");
    }
})




app.post('/login',async(req,res)=>{
    const data=await user.find({
        userEmail:req.body.userEmail
  
    })
   


    const validPass=await bcrypt.compare(req.body.userPass,data[0].userPass)

    if(data.length>0 && validPass){
        // res.send("<h1>Login Successful</h1>")
        res.render('dashboard.ejs')


    }else{
        res.send(`
            <script>
            alert("<h1>Invalid Credential</h1>")
            window.location.href='/login'
            </script>
            `)
    }
})

//........................................... 

app.post('/signup', upload.single('profilePic'), async (req, res) => {
    try {
        const { userName, userEmail, userPass } = req.body;
        const profilePic = req.file ? req.file.filename : null;

        const hashpassword = await bcrypt.hash(userPass, 10);

        const data = new user({
            userName,
            userEmail,
            userPass: hashpassword,
            profilePic
        });

        await data.save();

        res.status(201).send("User registered successfully");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error while signing up");
    }
});

// for edit & delete



app.get('/delete/:id',async(req,res)=>{
    const id=req.params.id;
    
    await user.findByIdAndDelete(id)
    // res.send("<h1>Deleted id is </h1>"+id)

    res.redirect('/dashboard')
})


app.get('/edit/:id',async(req,res)=>{
    try{    
        const id=req.params.id;
        const result=await user.findById(id)
        // res.send (result)
       
        res.render('edit.ejs',{result})
    }catch(err){
        console.log(err)
    }

    

})

app.post('/editdata/:id',async(req,res)=>{
    const id=req.params.id;
        await user.findByIdAndUpdate(id)

    res.redirect('/dashboard')
})






app.listen(PORT,()=>{
    console.log(`app running successful on http://${HOST}:${PORT}`)
})

