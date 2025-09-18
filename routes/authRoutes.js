const express = require("express");
const router = express.Router();
const passport = require("passport");

const UserModel = require("../models/userModel");
//getting the manager-and-agent form
router.get("/manager", (req, res) => {
  res.render("manager-and-agent", { title: "manager-and-agent page" }); // inside the brackets you put the file name but you dont put the extenssion because the system already know .
});

router.post("/manager", async (req, res) => {
  try {
    const user = new UserModel(req.body);
    console.log(req.body);
    let existingUser = await UserModel.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).send("Email already exists");
    } else {
      await UserModel.register(user, req.body.password, (error) => {
        if (error) {
          throw error;
        }
        res.redirect("/logIn");
      });
    }
  } catch (error) {
    res.status(400).send("There was an error, try again");
  }
  // when you use render inside the brackets you specify a file name, but when you use redirect you specify a route inside the brackets
});

//login route
router.get("/logIn", (req, res) => {
  res.render("logIn", { title: "logIn page" }); // inside the brackets you put the file name but you dont put the extenssion because the system already know .
});

router.post(
  "/logIn",
  passport.authenticate("local", { failureRedirect: "/login" }),
  (req, res) => {
    req.session.user = req.user;
    if (req.user.role === "Manager") {
      res.redirect("/stock2");
    } else if (req.user.role === "Sales Agent") {
      res.redirect("/sales");
    } else res.render("noneuser");
  }
);
//logout route
router.get("/logout", (req, res) => {
  if (req.session) {
    req.session.destroy((error) => {
      if (error) {
        return res.status(500).send("error logging out");
      }
      res.redirect("/");
    });
  }
});


//route for getting users data from the database
router.get("/getusers", async (req, res) => {
  try {
    let users = await UserModel.find().sort({$natural:-1});
    console.log(users)
    res.render("userDisplay", {users});
  } catch (error) {
    res.status(400).send("Unable to get users data from the database")
  }
});


module.exports = router;
