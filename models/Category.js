const mongoose = require("mongoose")

const CategorySchema = new mongoose.Schema(
    {
     name:{
        type: String,
        required: [true, "Kategoriin neriig oruulna uu"],
        unique: true,
        trim: true,
        maxlength: [50, "Kategoriin nernii urd deed tald ni  50 temdegt baih yostoi"]

     },
     description:{
        type: String,
        unique: true,
        required: [true, "Kategoriin tailbar zaawal oruulah yostoi"],
        maxlength: [500, "Kategoriin temdegt deed urt ni 500 baih yostoi"]
     },
      photo: {
            type:String,
            default: "no photo.jpg"
            
        },
      AverageRating:{
        type: Number,
        min: [1, "Rating ni hamgiin bagadaa 1 baih yostoi "],
        max: [10,"Rating ni hamgiin ihdee 10 baih yostoi "]
      },
      AveragePrice:{
        type: Number,
      },
      CreatedAt:{
        type: Date,
        default: Date.now

      }


    })
module.exports = mongoose.model("Category", CategorySchema)