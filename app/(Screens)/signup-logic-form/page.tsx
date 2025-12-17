"use client"

import { BAFormElement } from "basuite"
import { use, useState } from "react"
import { login, signup } from "@/config/firebase-functions"
import { useRouter } from "next/navigation"
import { message } from "antd"


export default  function SignUpPage(){

const [model , setModel] = useState({})
const route = useRouter()
const handleSignUpform = () =>{
        signup(model).then((res)=>{
          console.log(res)
          route.push("/")
        })
        .catch((err)=>{
          console.log(err)
          alert(message.error)
        })
        
}



return <>

         <h1>SignUp Page Logic</h1>
         <BAFormElement model={model} setModel={setModel} 
         
         onSaveClick={handleSignUpform}
         
         formElement={[
           {
            elementType : "input",
            key: "FirstName",
            col: 12,
            label: "First Name",
            placeholder: "Enter Your First Name"
           },
              {
            elementType : "input",
            inputType: "emailinput",
            key: "Email",
            col: 12,
            label: "Email",
            placeholder: "Enter Your Email"
           },
          {
            elementType : "input",
            inputType: "passwordinput",
            key: "password",
            col: 12,
            label: "password",
            placeholder: "Enter Your password"
           }
           
           
         ]}></BAFormElement>
         



</>
}