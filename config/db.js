

const Sequelize=require('sequelize')


const database=new Sequelize("sequelize_transaction","root","Raghav@123",{
    host:"localhost",
    dialect:"mysql"
});



( 
    async()=>{
    try{
       await database.authenticate()
       console.log("Connected Successfully")

    }
    catch(err){
        console.log(err)
    }
}

)()

module.exports=database