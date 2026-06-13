import mongoose from "mongoose";
await mongoose.connect("mongodb://admin:admin@localhost:27017/?replicaSet=myReplicaSet&authSource=admin")
mongoose.set("autoCreate",false)
  const hii = await mongoose.model("hi",{
    name:String,
    age:Number
  })
const data =await  hii.insertMany({name:"manoj",age:"03"})
console.log(data) 