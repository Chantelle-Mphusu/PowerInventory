import { FaBox, FaHome, FaShoppingCart, FaTable, FaTruck, FaUsers, FaCog, FaSignOutAlt } from 'react-icons/fa'
import { NavLink } from 'react-router'

const Sidebar = () => {

    const menuItems = [
        {
            name: "Dashboard",
            icon:<FaHome/>,
            path:"/admin-dashboard",
            isParent:true
        },
        {
            name:"Categories",
            icon:<FaTable/>,
            path:"/admin-dashboard/categories",
            isParent:false
        },
        {
            name:"Products",
            icon:<FaBox/>,
            path:"/admin-dashboard/products",
            isParent:false
        },
        {
            name:"Suppliers",
            icon:<FaTruck/>,
            path:"/admin-dashboard/suppliers",
            isParent:false
        },
        {
            name:"Orders",
            icon:<FaShoppingCart/>,
            path:"/admin-dashboard/orders",
            isParent:false
        },
        
        {
            name:"Logout",
            icon:<FaSignOutAlt/>,
            path:"/admin-dashboard/logout",
            isParent:false
        }
    ]
  return (
    <div className='flex flex-col h-screen  bg-gradient-to-br from-blue-500 to-purple-600 text-white w-16  md:w-64 fixed'>
         <div className='h-16 flex flex-items justify-center md:justify-start'>
           <span className=' text-xl font-bold mt-5 ml-8'>Smart Inventory</span>
           <span className='md:hidden text-xl font-bold'>SIMS</span>
        </div>
        <div>
            <ul className='space-y-2 p-2 mt-5'>
                {menuItems.map((item)=>(
                    <li key={item.name}>
                        <NavLink 
                        end={item.isParent}
                        className={({isActive})=> isActive ? " flex items-center p-2 text-base font-bold text-white  " : "flex items-center p-2 text-base font-normal text-white hover:bg-purple-900 rounded-lg"} 
                        to={item.path}>
                            <span className='text-xl mt-5'>{item.icon}</span>
                            <span className='ml-4 hidden md:block mt-5'>{item.name}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </div>
    </div>
   
  )
}

export default Sidebar