import express from "express";
import ejs from "ejs";
import mongoose from "mongoose";
import bodyParser from "body-parser";
const port = 3000;
const app = express();
app.use(bodyParser.urlencoded({extended:true}));
const aboutMe =
  " Hello! I'm Ibrahim, a passionate software engineer with 5+ years of experience in developing web and desktop applications. I specialize in   C++, Java, and modern web technologies like HTML, CSS, and JavaScript.";
const aboutContact = "i am ibrahim";
const info = "Description: Enter your Title and then start Writing!";
const TitleContent =
  "Hello! I'm Ibrahim, a passionate software engineer with 5+ years of experience in developing web and desktop applications. I specialize in   C++, Java, and modern web technologies like HTML, CSS, and JavaScript.";
const Intro = "Welcom To My Home Page!";

// mongoose.connect("mongodb://localhost:27017/dataBase",{useNewUrlParser:true })
// .then(()=>{
//   console.log("Database connected Succesfully");
// })
// .catch((err)=>{
// console.error("Database not connected",err);
// });

app.set("view engine", "ejs");
app.use(express.static("public"));

let posts = [];
app.get("/", (req, res) => {
  res.render("home", {
    TitleContent: TitleContent,
    posts: posts,
  });
});
app.get("/about", (req, res) => {
  res.render("about", {
    aboutMe: aboutMe,
  });
});
app.get("/contact", (req, res) => {
  res.render("contact", {
    aboutContact: aboutContact,
  });
});

app.get("/create", (req, res) => {
  res.render("createBlog");
});
app.post("/create", (req, res) => {
  const post = {
    postTitle: req.body.postTitle,
    postBody: req.body.postBody,
  };
  posts.push(post);
  res.redirect("/");
});

// clearign posts on web browser once created
app.get("/clear", (req, res) => {
  posts = [];
  res.redirect("/");
});
app.listen(port, () => {
  console.log("server is running at port " + port);
});
