const { log } = require("console");
const express = require("express");
const app = express();
const path = require("path");
const multer = require("multer");
const { v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");
//app.use(express.static(path.join(__dirname, "pages")));

app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

const port = "1000";
app.listen(port , ()=>{
    console.log(`server running at port ${port}`);
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "public/assets")); // make sure "uploads" folder exists
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); 
  },
});

const upload = multer({ storage });
//app.use("/assets", express.static("assets"));

let data = [
    {
        id:uuidv4(), 
        username: "nidhi",
        content: "hey hey hey",
        image : "/assets/Screenshot 2024-06-12 180000.png"
    },
    {
        id:uuidv4(),
        username: "sam Altman",
        content: "blah blah",
        image : "/assets/Screenshot 2024-07-29 202734.png"
    },
    {
        id:uuidv4(),
        username: "json",
        content: "96 followers already.",
        image : "/assets/Screenshot 2025-08-16 160524.png"
    }
];

app.get("/posts", (req, res) => {
    res.render("index.ejs", { data });
});

app.get("/posts/new", (req,res) =>{
    res.render("newPost.ejs");
});


app.post("/posts" ,upload.single("image"), (req,res) =>{
    const image = req.file ? "/assets/" + req.file.filename : null;

    let { username, content} = req.body;
    let id = uuidv4();

    data.push({id, username, content, image});
  res.redirect("/posts");
});


app.get("/posts/:id" , (req,res)=>{
    const { id } = req.params;
    let post = data.find((p) => id == p.id);
    console.log(post);
    //res.send("working")
    console.log(post.image);
    
    res.render("detail.ejs", { post });
});

app.patch("/posts/:id", upload.single("image"), (req,res)=>{
    let { id } = req.params;
    let post = data.find((p) => id == p.id);

    let newContent = req.body.content;
    let newImage = req.file ? "/assets/" + req.file.filename : post.image; 

    post.content = newContent;
    post.image = newImage;
    console.log(post);
    
    console.log(newContent);
    console.log(newImage);

    // res.render("update.ejs",{post});
    res.redirect("/posts");
});

app.get("/posts/:id/update", (req,res) =>{
    let { id } = req.params;
    let post = data.find((p) => id == p.id);

    if (!post) {
        return res.status(404).send("Post not found!");
    }
    

    res.render("update.ejs", { post });
    console.log("working");

});

app.delete("/posts/:id" , (req,res) => {
    let { id } = req.params;
    let post = data.find((p) => id == p.id);

    data = data.filter((p) => id != p.id );
    res.redirect("/posts");
});