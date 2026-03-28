const Listing = require("./models/listing");
const Review = require("./models/review.js");
const { listingSchema , reviewSchema} = require("./schema.js");
const ExpressError = require("./utils/ExpressError.js");

module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.saveOriginalURL = req.originalUrl;
        req.flash('error','You have to be loggedin!');
        return res.redirect('/login');
    }
    
    next();
};

module.exports.savedURL = (req , res, next)=>{
    if(req.session.saveOriginalURL){
        res.locals.originalURL = req.session.saveOriginalURL;
    }
    next();
};

module.exports.isOwner = async(req, res, next)=>{
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash('error' , 'You are not the owner of this listing!');
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.isReviewAuthor = async(req, res, next)=>{
    let { id , reviewId} = req.params;
    let review = await Review.findById(reviewId);
    if(!review.author._id.equals(res.locals.currUser._id)){
        req.flash('error' , 'You are not the owner of this review!');
        return res.redirect(`/listings/${id}`);
    }
    next();
}

// Middleware of SchemaValidation for listings(Server side)
module.exports.validateListing = (req, res, next) => {
  let { error, value } = listingSchema.validate(req.body);
  if (error || value === undefined) {
    throw new ExpressError(400, error || "listing object is required!");
  } else {
    next();
  }
};

// Middleware of SchemaValidation for listings(Server side)
module.exports.validateReview = (req ,res ,next)=>{
    let {error , value} = reviewSchema.validate(req.body);
    if(error || value === undefined){
        throw new ExpressError(400 , error || 'review object is required!')
    }else{
        next();
    }
}