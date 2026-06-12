// Fixed: renamed export from AdminProductsPage to AdminAddProduct
// to avoid name collision with adminproductspage.jsx
export default function AdminAddProduct() {
   return(
      <div className="w-full h-full flex items-center justify-center bg-purple-500">
         <h1 className="text-3xl font-bold text-secondary">Add New Product</h1>
      </div>
   )
}
