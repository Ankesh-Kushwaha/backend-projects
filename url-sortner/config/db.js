import mongoose from 'mongoose';

export const DBconnection=async()=>{
  try{
     const connect = (await mongoose.connect(process.env.DATABASE_URL));
     if(connect){
       console.log("database connection sucessfull");
     }
  }
  catch(err){
    console.error("database connection failed", err.message);
  }
}