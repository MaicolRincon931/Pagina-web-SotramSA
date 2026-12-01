import type React from "react";

 
export default function ErrorMessage({children}: {children: React.ReactNode}) {
  return (
   <p className="text-center my-4  p-2 uppercase text-sm font-black
     bg-red-600 text-white">
    {children}
   </p>
  )
}
