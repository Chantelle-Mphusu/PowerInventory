import Supplier from "../models/Supplier.js";


const createSupplier = async (req, res) => {
    try{
        const { name,  address, contact, email } = req.body;

        const existingSupplier = await Supplier.findOne({ 
            name
        });
        if(existingSupplier){
            return res.status(400).json({success: true, message: "Supplier already exists"});
        }

        //Create new supplier
        const newSupplier = new Supplier({
            name,
            address,
            contact,
            email       
         });
        await newSupplier.save();
        res.status(201).json({success: true, message: "Supplier created successfully"});    
    }catch(error){
        console.error("Error in adding supplier", error);
        res.status(500).json({success:false, message: "Something went wrong"});
    }
}


const getAllSuppliers = async (req, res) => {  
    try{
        const suppliers = await Supplier.find();
        res.status(200).json({success: true, data: suppliers});
    }catch(error){
        console.error("Error in fetching categories", error);
        res.status(500).json({success:false, message: "Something went wrong"});
    }
}

const deleteSupplier = async (req, res) => {
     try {
        const { id } = req.params;
        const supplier = await Supplier.findById(id);

        //check if category exists
        if (!supplier) {
            return res.status(404).json({ success: false, message: "Supplier not found" });
        }

        await Supplier.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Supplier deleted successfully" });
    } catch (error) {
        console.error("Error in deleting supplier", error);
        res.status(500).json({ success: false, message: "Something went wrong" });
    }
}

const updateSupplier = async (req, res) => {
    try {
        const { id } = req.params;
        const { name,  address, contact, email } = req.body; 
        const supplier = await Supplier.findById(id);

        if (!supplier) {
            return res.status(404).json({ success: false, message: "Supplier not found" });
        }      

       await Supplier.findByIdAndUpdate(
    id,
    { name,  address, contact, email },
    { new: true }
);


        res.status(200).json({ success: true, message: "Supplier details updated successfully" });
    } catch (error) {
        console.error("Error in updating supplier details", error);
        res.status(500).json({ success: false, message: "Something went wrong" });
    }
}

export {createSupplier, getAllSuppliers, deleteSupplier, updateSupplier};