const mongoose = require("mongoose");
const review = require("./review");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: [true, "Title is required."],
    trim: true,
  },
  description: {
    type: String,
    required: [true, "Description is required."], // Add required to match your form validations
    trim: true,
  },
  image: {
    url: String,
    filename: String,
  },
  price: {
    type: Number,
    required: [true, "Price is required."],       // Add required
    min: [0, "Price must be a positive number."],
  },
  location: {
    type: String,
    required: [true, "Location is required."],    // Add required
    trim: true,
  },
  country: {
    type: String,
    required: [true, "Country is required."],     // Add required
    trim: true,
  },
  reviews: [
    {
      type : Schema.Types.ObjectId,
      ref: "Review",
    }
  ],
  owner: {
  type: Schema.Types.ObjectId,
  ref: "User",
  required: true  // This will prevent creation without an owner
},

});

listingSchema.post("findOneAndDelete", async (listing) =>{
  if(listing){
   await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
