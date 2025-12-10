"use client"
import axios from "axios"
import { useState } from "react"
export default function Signup(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    return (
        <div>
            <input type="text" onChange={(e)=>{setEmail(e.target.value)}} placeholder="Email" className="border p-2 m-2"/>
            <input type="password" onChange={(e)=>{setPassword(e.target.value)}} placeholder="Password" className="border p-2 m-2"/>
            <button onClick={()=>{axios.post("http://localhost:3000/api",{email,password})}} className="bg-blue-500 text-white p-2 m-2">Sign Up</button>
        </div>
    )
}