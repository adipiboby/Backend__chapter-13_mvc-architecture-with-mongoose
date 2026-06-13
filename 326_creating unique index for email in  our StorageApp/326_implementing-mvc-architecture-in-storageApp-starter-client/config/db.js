// import { MongoClient } from "mongodb";
import mongoose from "mongoose";
// export const client = new MongoClient(
//   "mongodb://admin:admin@localhost:27017/?replicaSet=myReplicaSet&authSource=admin"
// );

export async function connectDB() {
  try{

    await mongoose.connect("mongodb://admin:admin@localhost:27017/?replicaSet=myReplicaSet&authSource=admin")
     console.log("Database connected");
  }catch(err){
console.log(err)
console.log("could not connect to the database")
    process.exit(1);

  }
  // return db;
}

process.on("SIGINT", async () => {
  await mongoose.disconnect();
  console.log("database Disconnected!");
  process.exit(0);
});
