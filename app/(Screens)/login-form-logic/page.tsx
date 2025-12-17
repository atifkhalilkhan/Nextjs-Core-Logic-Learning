"use client"

import { BAFormElement } from "basuite"
import { use, useState } from "react"
import { login } from "@/config/firebase-functions"
import { redirect } from "next/dist/server/api-utils"
import { useRouter } from "next/navigation"


export default  function loginpage(){

const [model,setModel] = useState({email:"",password:""}) 
const route = useRouter()
const handleloginform = () =>{
    login(model.email,model.password)
    .then((res)=>{
      console.log(res)
      route.push("/signup-logic-form")
    }).catch((err)=>{console.log(err)})    
    }



return <>

         <h1>Login Page Logic</h1>
         <BAFormElement model={model} setModel={setModel} 
         
         onSaveClick={handleloginform}
         
         formElement={[
          
           {
            elementType : "input",
            inputType: "emailinput",
            key: "email",
            col: 12,
            label: "Email",
            placeholder: "Enter Your Email"
           },
          {
            elementType : "input",
            inputType: "passwordinput",
            key: "password",
            col: 12,
            label: "Email",
            placeholder: "Enter Your Email"
           }
           
           
         ]}></BAFormElement>
         



</>
}