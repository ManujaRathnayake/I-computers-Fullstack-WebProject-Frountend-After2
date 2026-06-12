import { Route, Routes, Link } from "react-router-dom"; 
import AdminProductsPage from "./admin/adminproductspage";
import AdminAddProduct from "./admin/adminaddproduct";

export default function AdminPage() {
   return (
      <div className="w-full h-screen bg-accent flex items-center ">
         <div className="w-[300px] h-full bg-accent">
            <Link to="/admin/" className="block p-4 text-white hover:bg-gray-700">Orders</Link>
            <Link to="/admin/products" className="block p-4 text-white hover:bg-gray-700">Products</Link>
            <Link to="/admin/users" className="block p-4 text-white hover:bg-gray-700">Users</Link>
            <Link to="/admin/reviews" className="block p-4 text-white hover:bg-gray-700">Reviews</Link>
         </div>
         
         <div className="w-[calc(100%-300px)] h-full border-[10px] bg-primary border-accent rounded-2xl">
            <Routes>
               {/* Nested routes inside <Route path="/admin/*"> must use relative paths */}
               <Route path="/" element={<h1>Orders Dashboard</h1>} />
               <Route path="products" element={<AdminProductsPage />} />
               <Route path="products/add" element={<AdminAddProduct />} />
               <Route path="users" element={<h1>Users</h1>} />
               <Route path="reviews" element={<h1>Reviews</h1>} />
            </Routes>
         </div>
      </div>
   );
}
