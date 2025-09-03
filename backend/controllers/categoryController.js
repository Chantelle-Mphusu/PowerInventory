import Category from '../Models/Category.js';


const addCategory = async (req, res) => {
    try{
        const {categoryName, categoryDescription} = req.body;
       

        const existingCategory = await Category.findOne({
            name: categoryName
        }); 
        if(existingCategory){
            return res.status(400).json({message: "Category already exists"});
        }

        //Create new category
        const newCategory = new Category({
            categoryName,
           categoryDescription,   
            
        });
        await newCategory.save();
        res.status(201).json({success: true, message: "Category created successfully"});    
    }catch(error){
        console.error("Error in adding category", error);
        res.status(500).json({success:false, message: "Something went wrong"});
    }

}

const getCategories = async (req, res) => {
    try{
        const categories = await Category.find();
        res.status(200).json({success: true, data: categories});
    }catch(error){
        console.error("Error in fetching categories", error);
        res.status(500).json({success:false, message: "Something went wrong"});
    }
}   

const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { categoryName, categoryDescription } = req.body; 
        const category = await Category.findById(id);

        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }      

       await Category.findByIdAndUpdate(
    id,
    { categoryName, categoryDescription },
    { new: true }
);


        res.status(200).json({ success: true, message: "Category updated successfully" });
    } catch (error) {
        console.error("Error in updating category", error);
        res.status(500).json({ success: false, message: "Something went wrong" });
    }
}

const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);

        //check if category exists
        if (!category) {
            return res.status(404).json({ success: false, message: "Category not found" });
        }

        await Category.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Category deleted successfully" });
    } catch (error) {
        console.error("Error in deleting category", error);
        res.status(500).json({ success: false, message: "Something went wrong" });
    }

}

export { addCategory, getCategories, updateCategory, deleteCategory };