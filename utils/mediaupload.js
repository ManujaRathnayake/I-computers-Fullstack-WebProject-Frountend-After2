import { createClient } from "@supabase/supabase-js";

// TODO: Move these to your .env file as VITE_SUPABASE_URL and VITE_SUPABASE_KEY
const superbaseAPI = "https://kfkupzvdiojjavuhcyco.supabase.co";
const superbaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtma3VwenZkaW9qamF2dWhjeWNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODExNzcyMTgsImV4cCI6MjA5Njc1MzIxOH0.TtlFq7E2tIpnLlvFMVgNKLlo-idjnbKsUKV1mujcn0w";

const superBase = createClient(superbaseAPI, superbaseKey);

// Fixed: was incorrectly exporting a React component from a utility file.
// Now exports a plain async function that can be called from any component.
export default async function uploadMedia(file) {
   if (!file) {
      throw new Error("Please select a file first!");
   }

   const timeStamp = new Date().getTime();
   const cleanFileName = file.name.replace(/\s+/g, '_');
   const uniqueFileName = `${timeStamp}_${cleanFileName}`;

   const { data, error } = await superBase.storage
      .from('BlueskyNetworks')
      .upload(`public/${uniqueFileName}`, file, {
         cacheControl: '3600',
         upsert: false
      });

   if (error) {
      throw error;
   }

   const { data: publicUrlData } = superBase.storage
      .from('BlueskyNetworks')
      .getPublicUrl(`public/${uniqueFileName}`);

   return publicUrlData.publicUrl;
}
