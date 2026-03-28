const Listing = require('../models/listing');

module.exports.indexroute = (req, res, next) => {
  Listing.find({})
    .then((listings) => {
      res.render("./listing/index.ejs", { listings });
    })
    .catch((err) => {
      next(err);
    });
};

module.exports.newListing = (req, res) => {
  res.render("./listing/new.ejs");
};

module.exports.showListing = async (req, res, next) => {
  let { id } = req.params;
  Listing.findById(id)
    .populate({
      path :"reviews" ,
      populate:{
        path:"author"
      }
    })
    .populate("owner")
    .then((listing) => {
      if (listing === null) {
        req.flash("error", "listing you requested for does not exist!");
        return res.redirect("/listings");
      }
      res.render("./listing/show.ejs", { listing });
    })
    .catch((err) => {
      next(err);
    });
};

module.exports.createListing = async (req, res)=> {
    let url = req.file.path;
    let filename = req.file.filename;
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = {url , filename};
    await newListing.save();
    req.flash("success", "new listing added successfully!");
    res.redirect("/listings");
};

module.exports.editListing = (req, res, next) => {
  let { id } = req.params;
  Listing.findById(id)
    .then((listing) => {
      if (listing === null) {
        req.flash("error", "listing you requested for does not exist!");
        return res.redirect("/listings");
      }
      let originalImageUrl = listing.image.url;
      originalImageUrl = originalImageUrl.replace("/upload" , "/upload/w_220");
      res.render("listing/edit.ejs", { listing , originalImageUrl});
    })
    .catch((err) => {
      next(err);
    });
};

module.exports.updateListing = async (req, res, next) => {
  let { id } = req.params;
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  if(typeof req.file !== "undefined"){
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url , filename};
    await listing.save();
  }  
  req.flash("success", "listing updated successfully!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "listing deleted successfully!");
    res.redirect("/listings");
};