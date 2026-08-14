

const express=require("express")
const User=require("../models/User")
const sequelize=require("../config/db")


const transactionfunds=async(req,res)=>{

    const transaction=await sequelize.transaction()
    try{
        
        const {senderId,receiverId,amount}=req.body
        const sender=await User.findByPk(senderId,{transaction})
        const receiver=await User.findByPk(receiverId,{transaction})

        if(!sender || !receiver){
            throw new Error("User not found")
        }
        if(sender.balance <amount){
            throw new Error("Insufficient balance")
        }
        sender.balance-=amount
        await sender.save({transaction})

        //Crash
        // if(Math.random()!=0.5) throw new Error("Crashed")

            receiver.balance+=amount

        await receiver.save({transaction})

        console.log("Transaction Successfull")
        await transaction.commit()
        res.status(200).json({
            "success":"Transaction is successfull"
        })
    }
    catch(error){
        await transaction.rollback()
       console.error('transaction Failed:',error.message)
       res.status(500).json({"error ":error.message})
    }
}


const createUser=async(req,res)=>{
    try{
               
       const {name,balance}=req.body
       const user=await User.create({name,balance})
       res.status(201).json(user)

    }
    catch(error){
        res.status(500).json({error:error.message})
    }
}

module.exports={transactionfunds,createUser}