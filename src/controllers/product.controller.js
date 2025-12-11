import path from "path";
import ProductModel from "../models/product.model.js";

export default class ProductController {
  getProducts(req, res, next) {
    let products = ProductModel.get();
    return res.render("products", { products: products,userEmail:req.session.userEmail });
  }
  getAddForm(req, res, next) {
    return res.render("new-product", { errorMessage: null,userEmail:req.session.userEmail });
  }
  addNewProduct(req, res, next) {
    const{name,desc,price}=req.body;
    const imageUrl="/images/"+req.file.filename;
    ProductModel.add(name,desc,price,imageUrl);
    let products = ProductModel.get();
    return res.render("products", { products: products ,userEmail:req.session.userEmail});
  }

  getUpdateProductView(req, res, next) {
    //1.if product exists then return view.
    const  id  = req.params.id;

    const productFound = ProductModel.getById(id);
    if (productFound) {
      return res.render("update-product", {
        product: productFound,
        errorMessage: null,
      });
    } else {
      res.status(401).send("Product not found");
    }
    //2.else return errors.
  }
  postUpdateProduct(req,res,next){
    ProductModel.update(req.body);
    var products = ProductModel.get();
    return res.render("products", { products: products,userEmail:req.session.userEmail });

  }
  getDeleteProduct(req,res){
    const id=req.params.id;
    const productFound=ProductModel.getById(id);
    if(!productFound){
      res.status(401).send("Product not found");

    }
    ProductModel.delete(id);
    var products = ProductModel.get();
    return res.render("products", { products: products,userEmail:req.session.userEmail });
  }
}
