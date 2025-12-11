import express from "express";
import ProductController from "./src/controllers/product.controller.js";
import UserController from "./src/controllers/user.controller.js";

import path from "path";
import expressEjsLayouts from "express-ejs-layouts";
import validateRequest from "./src/middleware/validation.middleware.js";
import { uploadFile } from "./src/middleware/file-upload.middleware.js";
import session from "express-session";
import { auth } from "./src/middleware/auth.middleware.js";
import cookieParser from "cookie-parser";
import { setLastVisit } from "./src/middleware/lastVisit.middleware.js";

const server = express();
server.use(express.static("public"));
server.use(cookieParser());

server.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}))
//parsing form data
server.use(express.urlencoded({ extended: true }));
//setup view engine
server.set("view engine", "ejs");
server.use(expressEjsLayouts);

//creating an instance of ProductController
const productController = new ProductController();
const userController = new UserController();
server.get("/",auth,setLastVisit, productController.getProducts);
server.get("/new",auth, productController.getAddForm);
server.get("/update-product/:id",auth, productController.getUpdateProductView);
server.get("/register", userController.getRegister);
server.get("/login", userController.getLogin);
server.post("/register", userController.postRegister);
server.post("/login", userController.postLogin);
server.get("/logout", userController.logout);

server.post("/",uploadFile.single('imageUrl'),auth, validateRequest, productController.addNewProduct);
server.post("/update-product",auth, productController.postUpdateProduct);
server.post("/delete-product/:id",auth, productController.getDeleteProduct);
server.set("views", path.join(path.resolve(), "src", "views"));

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
