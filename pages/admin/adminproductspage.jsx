import { Link } from "react-router-dom"; 
import { FaPlus } from "react-icons/fa6";
export default function AdminProductsPage() {
    return(
        <div className="w-full h-full flex items-center justify-center">
            {/* Fixed: path changed from "/admin/add-product" to "/admin/products/add" to match the route */}
            <Link to="/admin/products/add" className="fixed bottom-10 right-10 w-15 h-15 flex items-center justify-center bg-green-500 text-black px-4 py-2  rounded-full hover:bg-green-600 transition-colors">
                <FaPlus className="text-white text-3xl shadow-2xl " /> 
            </Link>  
        </div>
    )
}
