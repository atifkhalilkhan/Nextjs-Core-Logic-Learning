"use client"
import axios from "axios"
import { BABox } from "basuite"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function FakeProduct(){
    
    const [data,setdata] = useState<any>()
    const Params = useParams()

    const GetDataById = () =>{
        axios.get(`https://fakestoreapi.com/products/${Params.id}`).then((res)=>{
           setdata(res.data)
        }).catch((err)=>{
           console.log(err)
        })
    }

    useEffect(()=>{GetDataById()},[Params.id])
     if(!data) return <p>loading.......</p>;
    return<>

      <BABox>
    <p>{data.price}</p>
    <p>{data.catgary}</p>
    <p>{data.discriptions}</p>
    <p>{data.title}</p>
    <Image src={data.image} alt={data.title}  width={50} height={50}/>
             

      </BABox>
  


    </>
}