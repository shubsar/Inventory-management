import express from "express";
import ProductController from "./src/controllers/product.controller.js";
import path from "path";
import expressEjsLayouts from "express-ejs-layouts";
import validateRequest from "./src/middleware/validation.middleware.js";
import { uploadFile } from "./src/middleware/file-upload.middleware.js";

const server = express();
server.use(express.static("public"));
//parsing form data
server.use(express.urlencoded({ extended: true }));
//setup view engine
server.set("view engine", "ejs");
server.use(expressEjsLayouts);

//creating an instance of ProductController
const productController = new ProductController();
server.get("/", productController.getProducts);
server.get("/new", productController.getAddForm);
server.get("/update-product/:id", productController.getUpdateProductView);

server.post("/",uploadFile.single('imageUrl'), validateRequest, productController.addNewProduct);
server.post("/update-product", productController.postUpdateProduct);
server.post("/delete-product/:id", productController.getDeleteProduct);
server.set("views", path.join(path.resolve(), "src", "views"));

server.listen(3000, () => {
  console.log("Server is running on port 3000");
});
