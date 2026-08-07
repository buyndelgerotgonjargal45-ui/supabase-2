"use client"
import {Input} from ("@/components/ui/input");
import {useState} from "react"


const Page =  () => {

    const handleImage = (event) => {
        event.target.files
    }
    return (
        <input type="file "></input>
    )

}
export default Page;