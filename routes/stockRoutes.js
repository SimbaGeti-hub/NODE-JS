const express = require('express');
const router = express.Router();
const multer = require("multer")
const {ensureauthenticated,ensureManager} = require("../middleware/auth")

const StockModel = require("../models/stockModel");
const stockModel = require('../models/stockModel');
//image upload configs
let storage = multer.diskStorage({
    destination:(req,file,cb) => {
        cb(null,"/public/uploads")
    },
    filename:(req,file,cb) => {
        cb(null,file.originalname)
    }
})
const upload = multer({storage:storage})
//  ensureauthenticated, ensureManager  --this  'ensureauthenticated, ensureManager' is added for protecting the routes so that only specified users can access that route
// router.get("/stock2", upload.single (req, res) => {
//     res.render("stock2");
// });

// router.post("/stock2", async (req, res) => {
//     try {
//         const stock = new StockModel(req.body)
//         stock.image = req.file.path
//         console.log(req.body);
//         await stock.save()
//         res.redirect('/dashboard')
//     } catch (error) {
//        console.error(error) 
//        res.redirect('/stock2')
//     }
// });

// router.get("/dashboard", (req, res) => {
//     res.render("dashboard3");
// });


router.get("/stock2", (req, res) => {
    res.render("stock2");
});

router.post("/stock2", async (req, res) => {
    try {
        const stock = new StockModel(req.body)
        console.log(req.body);
        await stock.save()
        res.redirect('/dashboard')
    } catch (error) {
       console.error(error) 
       res.redirect('/stock2')
    }
});

router.get("/dashboard", (req, res) => {
    res.render("dashboard3");
});

//Route that captures stock data from the database.
router.get("/stocklist", async (req, res) => {
    try {
        let items = await stockModel.find().sort({$natural:-1});
        console.log(items)
        res.render("stockDisplay",{items} );
    } catch (error) {
        res.status(400).send("Unable to get data from the database.")
    }
    
});

//updating stock
router.get("/editstock/:id", async (req, res) => {
    let item = await stockModel.findById(req.params.id);
    // console.log(item)
    res.render(`editStock`, {item });
})
router.put("/editstock/:id", async (req, res) => {
    try {
        // res.render
        // console.log(req.params.id);
        const stock = await stockModel.findByIdAndUpdate(req.params.id,req.body,{new: true});
        // console.log(stock)
        if(!stock){
            return res.status(404).send("stock not found")
        }
        res.redirect('/stocklist')
    } catch (error) { 
    }
});

//delete stock route
router.post("/deletestock", async(req, res) =>{
    try {
        await stockModel.deleteOne({_id:req.body.id});
        res.redirect("/stocklist")
    } catch (error) {
        console.log(error-message)
        res.status(400).send("Unable to delete item from the database")
    }
})











module.exports = router;