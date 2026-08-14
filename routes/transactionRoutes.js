

const express=require("express")

const {createUser,transactionfunds}=require("../controllers/transaction")

const router=express.Router()




//Route for creating a User
router.post('/create',createUser)


//Route for transfering funds
router.post('/transfer',transactionfunds)

module.exports=router




