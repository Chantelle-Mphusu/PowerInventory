import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    categoryName: {
        type: String,
        required: true,
        enum:["Young adult","Dark Romance", "Science Fiction", "Non-fiction","Historical Romance","Self Help","Fantasy"]
    },
    categoryDescription: {
        type: String,
        required: true,
    }})

    const Category =
  mongoose.models.Category || mongoose.model("Category", categorySchema);
    export default Category;