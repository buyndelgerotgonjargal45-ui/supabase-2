"use client"
import {Input} from ("@/components/ui/input");
import {useState} from "react"


const Page =  () => {

    const handleImage = async (event) => {
      const file = event.target.files[0]

      const response = await supabase.storage.from("image").upload(`pets${Date.now()}`, file);
    }

    useEffect (() => {
        const getImages= async () =>{
            const res = await supabase.storage.fro("image").getPublicUrl()
        }
    })
    return (
        <input type="file "></input>
    )

};
export default Page;