import {useState, useEffect} from 'react';
import axios from 'axios';
//import { set } from 'mongoose';



const Suppliers = () => {

    const [addEditModal, setAddEditModal] = useState(null);
    const [editSupplier, setEditSupplier] = useState(null);
    const [suppliers, setSuppliers] = useState([]);
     const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        address:'',
        contact: '',
        email: ''
    })

    const[filteredSuppliers, setFilteredSuppliers] = useState([])


    const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/api/supplier/all", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      setSuppliers(response.data.data || []);
      setFilteredSuppliers(response.data.data || []);
    } catch (err) {
      console.error("Error fetching suppliers:", err);
      setSuppliers([]);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchSuppliers();
  }, []);


  const handleSearch = (e) => {
  const value = e.target.value.toLowerCase();

  if (!value) {
    setFilteredSuppliers(suppliers);
  } else {
    const filtered = suppliers.filter((supplier) =>
      supplier.name.toLowerCase().includes(value) ||
      supplier.address.toLowerCase().includes(value) ||
      supplier.contact.toLowerCase().includes(value) ||
      supplier.email.toLowerCase().includes(value)
    );
    setFilteredSuppliers(filtered);
  }
};

    const handleChange = (e) => {
        const {name, value} = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }))
    }

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (editSupplier) {
    
    try {
      const response = await axios.put(
        `http://localhost:3000/api/supplier/${editSupplier}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        alert("Supplier updated successfully");
        setEditSupplier(null);
        setAddEditModal(false);
        setFormData({
          name: "",
          address: "",
          contact: "",
          email: "",
        });
        fetchSuppliers();
      } else {
        console.error("Error updating supplier", response.data.message);
        alert("Error updating supplier");
      }
    } catch (err) {
      console.error("Error updating supplier:", err);
      alert("Something went wrong while updating.");
    }
  } else {
   
    try {
      const response = await axios.post(
        `http://localhost:3000/api/supplier/add`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (response.data.success) {
        alert("Supplier added successfully");
        setAddEditModal(false);
        setFormData({
          name: "",
          address: "",
          contact: "",
          email: "",
        });
        fetchSuppliers();
      } else {
        console.error("Error adding supplier", response.data.message);
        alert("Error adding supplier");
      }
    } catch (err) {
      console.error("Error adding supplier:", err);
      alert("Something went wrong while adding.");
    }
  }
};


  const handleEdit = (supplier) => {
    setFormData({
        name: supplier.name,
        address: supplier.address,
        contact: supplier.contact,
        email: supplier.email
    });
    setEditSupplier(supplier._id);
    setAddEditModal(true);
  };

  const closeModal = () => {
    setAddEditModal(false);
    setFormData({
        name: '',
        address:'',
        contact: '',
        email: ''
    });
    setEditSupplier(null);
    }


  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Are you sure you want to delete this supplier? This action cannot be undone.");
    if( confirmDelete) {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/supplier/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );

      if (response.data.success) {
        alert("Supplier deleted successfully");
        fetchSuppliers();
      }
    } catch (err) {
      console.error("Error deleting supplier:", err);
      alert("Failed to delete supplier");
    }
  }
};

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className='w-full h-full flex flex-col gap-4 p-4'>
        <h2 className='font-bold text-lg'>Supplier Management</h2>
        <div className='flex justify-between items-center '>
            <input  onChange={handleSearch} type="text" placeholder='search' className="w-64 border border-blue-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"/>
            <button className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium px-6 py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition duration-200"
            onClick={() => setAddEditModal(1)}
            >
            Add Supplier</button>
        </div>

        {addEditModal && (
            <div className='fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center'>
            <div className='bg-white rounded-lg shadow-md p-4 w-1/3 relative'> 
                <h1 className='text-xl font-bold'> {editSupplier ? "Edit Supplier" : "Add Supplier"}</h1>
                <button className='absolute top-4 right-4 cursor-pointer font-bold text-lg' onClick={closeModal}>X</button>
                <form className='flex flex-col gap-4 mt-4' onSubmit={handleSubmit}>
                    <input type='text' name='name' value={formData.name} onChange={handleChange} placeholder='Supplier Name' className='border p-1- bg white rounded px-4'/>
                    <input type='text' name='address' value={formData.address} onChange={handleChange}  placeholder='Supplier Address' className='border p-1- bg white rounded px-4'/>
                    <input type='text' name='contact' value={formData.contact} onChange={handleChange} placeholder='Supplier Contact' className='border p-1- bg white rounded px-4'/>
                    <input type='email' name='email' value={formData.email} onChange={handleChange} placeholder='Supplier Email Address' className='border p-1- bg white rounded px-4'/>
                    <div className='flex justify-end gap-4'>
                       


             <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition duration-200"
            >
              {editSupplier ? "Save Changes" : "Add Supplier"}
            </button>
            {editSupplier && (
              <button
                type="button"
                className="w-full bg-gray-400 text-white font-medium py-2 rounded-lg shadow hover:bg-red-500 transition duration-200"
                onClick={closeModal}
              >
                Cancel
              </button>
            )}
                        </div>
                </form>
            </div>

       
      
            </div>
            )}

                 {/*SHOW EXISTING SUPPLIERS */}

            <div className="bg-white shadow-lg rounded-2xl p-6 border border-blue-200 flex-1">
          <h2 className="text-xl font-semibold text-blue-700 mb-4">
            Existing Suppliers
          </h2>
          {filteredSuppliers.length === 0 ? (
            <p className="text-gray-500">No Suppliers found.</p>
          ) : (
            <table className="w-full table-auto border-collapse">
              <thead>
  <tr className="bg-purple-500">
    <th className="border-white text-white px-4 py-2 text-left">#</th>
    <th className="border-white text-white px-4 py-2 text-left">Name</th>
    <th className="border-white text-white px-4 py-2 text-left">Address</th>
    <th className="border-white text-white px-4 py-2 text-left">Contact Number</th>
    <th className="border-white text-white px-4 py-2 text-left">Email Address</th>
    <th className="border-white text-white px-4 py-2 text-left">Actions</th>
  </tr>
</thead>
<tbody>
  {filteredSuppliers.map((supplier, index) => (
    <tr key={supplier._id}>
      <td className="border-white  px-4 py-2">{index + 1}</td>
      <td className="border-white  px-4 py-2">{supplier.name}</td>
      <td className="border-white  px-4 py-2">{supplier.address}</td>
      <td className="border-white  px-4 py-2">{supplier.contact}</td>
      <td className="border-white  px-4 py-2">{supplier.email}</td>
      <td className="border-white  px-4 py-2 flex gap-2">
        <button  className="bg-green-500 text-white px-3 py-1 rounded-lg"
            onClick={() => handleEdit(supplier)}
        >
            Edit</button>
        <button onClick={() => handleDelete(supplier._id)} className="bg-red-500 text-white px-3 py-1 rounded-lg">Delete</button>
      </td>
    </tr>
  ))}
</tbody>
            </table>
          )}
        </div>
    </div>
  )
}

export default Suppliers