const express = require('express');
const router = express.Router();
const {ensureauthenticated, ensureAgent} = require("../middleware/auth")

const SalesModel = require("../models/salesModels");
const salesModels = require('../models/salesModels');

router.get("/sales", (req, res) => {
    res.render("saleslog");
});

// router.get("/saleslist", async (req, res) => {
//     try {
//         let items = await salesModel.find().sort({$natural:-1});
//         console.log(items)
//         res.render("salesdisplay",{items} );
//     } catch (error) {
//         res.status(400).send("Unable to get data from the database.")
//     }
    
// });

router.post("/sales", ensureauthenticated, ensureAgent, async (req, res) => {
    try {
        const {saleId, saleDate, customerName, productSold, quantity, price }=req.body;
        const userId = req.session.user._id;
        
        const sale = new SalesModel({
            saleId, 
            saleDate, 
            customerName, 
            productSold, 
            quantity, 
            price,
            salesAgent: userId
        });
        console.log(userId);
        await sale.save()
        res.redirect('/dashboard')
    } catch (error) {
       console.error(error) 
       res.redirect('/dashboard')
    }
});

router.get("/dashboard", (req, res) => {
    res.render("dashboard");
});


////sales agent only sees their sales
router.get("/saleslist", async(req,res) =>{
    try {
        //sales agent only sees their sales
        const sales = await salesModel.find().populate("salesAgent","fullName")
        res.render('salesdisplay',{sales})
    } catch (error) {
        console.error(error.message)
        res.redirect('/');
    }
})







module.exports = router;