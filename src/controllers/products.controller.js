import productsDAO from "../dao/products.dao.js";
const productsControllers={};
productsControllers.getAll=(req,res)=>{
    productsDAO.getAll() // Llamamos al método del DAO
        .then((products)=>{
            res.json({
                data: products,
            });
        })
        .catch((error)=>{
            res.status(500).json({
                error:error,
            });
        })
    /*productsDAO()
    .then((products)=>{
        res.json(products);
    })
    .catch((err)=>{
        res.status(500).json({
            error:err
        })
    });*/
};
productsControllers.getOne=(req,res)=>{
    productsDAO
    .getOne(req.params.barcode)
    .then((product)=>{
        if(product)
            res.json({product})
        else
            res.status(404).json({error: "Product not found"})
    })
    .catch((error)=>{
        console.error("Error fetching products",error);
        res
            .status(500)
            .json({error: "An error ocurred while fetching the product"})
    });
};
productsControllers.insertOne = (req, res) => {
    const product = req.body;
    productsDAO
        .insertOne(product)
        .then((response) => {
            console.log(response);
            res.status(201).json({
                message: "Product inserted successfully",
                product: response,
            });
        })
        .catch((error) => {
            console.error("Error inserting product: ", error);
            res
                .status(400)
                .json({
                    error: "An error ocurred while inserting the product",
                    details: error.message,
                });
        });
};

productsControllers.updateOne = (req, res) => {

    productsDAO.updateOne(req.params.barcode, req.body)
        .then((result) => {
            if(result)
                res.json({message:"Product updated successfully", product:result})
            else
                res.status(404).json({error: "Product not found"})
        })
        .catch((err) => {
            console.error("Error al actualizar" + err);
            res.status(400).json({
                message: "Servidor no disponible",error:err
            });
        });
};


productsControllers.deleteOne=(req,res)=>{
    productsDAO
    .deleteOne(req.params.barcode)
    .then((result)=>{
        if(result.deletedCount > 0)
            res.json({
                message:"Product deleted successfully",
                product:result
            })
        else
            res.status(404).json({error: "Product not found"})
    })
    .catch((err)=>{
        console.log("An error has ocurred while deleting the product");
        res.status(500).json({error:err})
    });
};

export default  productsControllers;
