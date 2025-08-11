const express = require("express");
const router = express.Router();
const Listing = require("../models/listing");

// GET listings with search
app.get("/listings", async (req, res) => {
    const search = req.query.search || "";
    let allListings;

    if (search) {
        allListings = await Listing.find({
            $or: [
                { country: { $regex: search, $options: "i" } },
                { location: { $regex: search, $options: "i" } }
            ]
        });
    } else {
        allListings = await Listing.find({});
    }

    res.render("listings/index", { allListings, search });
});



module.exports = router;