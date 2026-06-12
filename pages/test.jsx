import { useState } from "react";
import uploadMedia from "../utils/mediaupload";

export default function TestPage() {
   const [file, setFile] = useState(null);

   async function handleUpload() {
      if (!file) {
         console.error("Please select a file first!");
         return;
      }

      try {
         // Fixed: uses the shared uploadMedia utility instead of duplicating Supabase logic
         const publicUrl = await uploadMedia(file);
         console.log("File uploaded successfully. Public URL:", publicUrl);
      } catch (error) {
         console.error("Error uploading file:", error.message);
      }
   }

   return (
      <div className="w-full h-screen flex justify-center items-center">
         <input 
            type="file" 
            onChange={(e) => setFile(e.target.files[0])}   
         />
         <button 
            onClick={handleUpload} 
            className="bg-secondary text-primary px-4 py-2"
         >
            Upload
         </button>
      </div>
   );
}
