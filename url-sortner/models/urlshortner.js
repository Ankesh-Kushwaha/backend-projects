import mongoose, { trusted } from 'mongoose';

const urlSchema = new mongoose.Schema({
  originalUrl: {
    type: String,
    required: true,
    index:true,
  },
  shortCode: {
    type: String,
    required:true
  },
  clicks: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default:Date.now(),
  }
})

const URL = mongoose.model("URL", urlSchema);
export default URL;