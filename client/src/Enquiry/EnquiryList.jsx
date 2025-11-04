import React from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import axios from 'axios';

export function EnquiryList({data=[],setFormData}) {
    let deleteRow=(delid)=>{
        axios.delete(`http://localhost:8020/api/website/enquiry/delete/${delid}`)
        .then((res)=>{
            console.log(res.data);
            if(res.data.status){
                // alert("Enquiry Deleted Successfully!");
                window.location.reload();
            }
        })
    }
    let editRow=(editid)=>{
        axios.get(`http://localhost:8020/api/website/enquiry/single/${editid}`)
        .then((res)=>{
            let data=res.data
            setFormData(data.enquiry)
            
        })
    }
    return (
        // console.log(data),
        <div>
            <h2 className='font-bold text-2xl'>Enquiry List</h2>
            <div className="overflow-x-auto">
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableHeadCell className='w-[5%]'>Sr. No.</TableHeadCell>
                            <TableHeadCell className='w-[20%]'>Name</TableHeadCell>
                            <TableHeadCell className='w-[20%]'>Email</TableHeadCell>
                            <TableHeadCell className='w-[15%]'>Phone</TableHeadCell>
                            <TableHeadCell className='w-[20%]'>Message</TableHeadCell>
                            <TableHeadCell className='w-[10%]'>Edit</TableHeadCell>
                            <TableHeadCell className='w-[10%]'>Delete</TableHeadCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            data.length>=1 ?
                                data.map((item, index) => {
                                    return (
                                        <TableRow key={index} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                            <TableCell>{index + 1}</TableCell>
                                            <TableCell>{item.name}</TableCell>
                                            <TableCell>{item.email}</TableCell>
                                            <TableCell>{item.phone}</TableCell>
                                            <TableCell>{item.message}</TableCell>
                                            <TableCell><button onClick={()=>editRow(item._id)} className='bg-blue-500 text-white px-3 py-1 rounded-md'>Edit</button></TableCell>
                                            <TableCell><button onClick={()=>deleteRow(item._id)} className='bg-red-500 text-white px-3 py-1 rounded-md'>Delete</button></TableCell>
                                        </TableRow>
                                    )
                                })
                                :
                                <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                                    <TableCell colSpan={7} className="text-center">
                                        No Enquiries Found
                                    </TableCell>
                                </TableRow>
                        }
                    </TableBody>
                </Table>
            </div>

        </div>
    )
}