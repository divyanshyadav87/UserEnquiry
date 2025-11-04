import React, { useEffect, useState } from 'react'
// import { Button } from "flowbite-react";
import { ToastContainer, toast } from 'react-toastify';
import { Button, Checkbox, Label, TextInput, Textarea } from "flowbite-react";
import { Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { EnquiryList } from './Enquiry/EnquiryList';
import axios from 'axios';


export default function Enquiry() {



  let [enquiryList, setEnquiryList] = useState([]);


  let [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    _id: ''
  });
  let saveEnquiry = (e) => {
    e.preventDefault();


    if (formData._id) {
      axios.put(`http://localhost:8020/api/website/enquiry/update/${formData._id}`, formData)
        .then((res) => {
          console.log(res.data);
          toast.success("Enquiry Updated Successfully!");
          setFormData({
            name: '',
            email: '',
            phone: '',
            message: '',
            _id:''
          });
          getAllenquiries();
        })
      

    }
    else {

      axios.post(`http://localhost:8020/api/website/enquiry/insert`, formData)
        .then((res) => {
          console.log(res.data);
          toast.success("Enquiry Submitted Successfully!");
          setFormData({
            name: '',
            email: '',
            phone: '',
            message: '',
          });
          getAllenquiries();
        })
    }

  }
  let getValue = (e) => {
    let inputValue = e.target.value;
    let inputName = e.target.name;
    let oldData = { ...formData };
    oldData[inputName] = inputValue;
    setFormData(oldData);
  }

  let getAllenquiries = () => {
    axios.get('http://localhost:8020/api/website/enquiry/view')
      .then((res) => {
        return res.data
      })
      .then((finalData) => {
        if (finalData.status) {
          setEnquiryList(finalData.enquiry)
        }
      })
  }

  useEffect(() => {
    getAllenquiries()
  }, []);

  return (
    <div>
      <ToastContainer />
      <h1 className='text-4xl font-bold text-center py-5'>User Enquiry</h1>
      <div className='grid grid-cols-[30%_auto] mx-5 gap-10'>
        <div className='bg-gray-200 p-4'>
          <h2 className='font-bold text-2xl'>Enquiry Form</h2>
          <form action="" onSubmit={saveEnquiry}>
            <div className='py-3'>
              <Label htmlFor="Name">Your Name</Label>
              <TextInput id="Name" type="Name" value={formData.name} onChange={getValue} name='name' placeholder="Enter Your Name" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="Email">Your Email</Label>
              <TextInput id="Email" type="Email" value={formData.email} onChange={getValue} name='email' placeholder="Enter Your Email" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="Phone">Your Phone Number</Label>
              <TextInput id="Phone" type="Phone" value={formData.phone} onChange={getValue} name='phone' placeholder="Enter Your Phone Number" required />
            </div>
            <div className='py-3'>
              <Label htmlFor="Message">Your Message</Label>
              <Label htmlFor="Message">Your message</Label>
              <Textarea id="Message" value={formData.message} onChange={getValue} name='message' placeholder="Leave a Message..." required rows={4} />
            </div>
            <Button type="submit" className='w-[100%] color-red'>
              {formData._id ? 'Update' : 'Save'}
            </Button>
          </form>

        </div>

        <EnquiryList data={enquiryList} setFormData={setFormData} />
      </div>
    </div>
  )
}
