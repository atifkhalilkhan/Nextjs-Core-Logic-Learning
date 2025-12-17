"use client"

import axios from "axios"
import { get } from "http"
import { use, useEffect, useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function APIplayground(){

    const [listdata , setdata] = useState([])
    const route = useRouter()
    const getdata = () =>{
        axios.get('https://fakestoreapi.com/products/').then((res)=>{
           setdata(res.data)
        }).catch((err)=>{
           console.log(err)
        })
    }

    useEffect(()=>{getdata()})

return <>

<h1>Fake Product Data</h1>

<table>
    <thead>
        <tr>
            <th>Title</th>
            <th>Catagory</th>
            <th>Price</th>
            <th>Description</th>
            <th>Image</th>
        </tr>
    </thead>
    <tbody>
        {listdata.map((x:any, i)=>
  <tr key={i} 
   onClick={() => route.push(`/fake-prduct-details-page-logic/${x.id}`)}>
            <td>${x.title}</td>
            <td>${x.category}</td>3
            <td>${x.price}</td>
            <td>${x.Description}</td>
            <td>
                   
                   <Image src={x.image} alt={x.title}  width={50} height={50}/>
            </td>
            
          </tr>
        )}
        
    </tbody>
</table>





</>
}