import React, { useState } from 'react'

const Modal = (props) => {
 
  const [name, Setname] = useState(props.user.name);
const [email, Setemail] = useState(props.user.email);
  return (
    <div className='fixed inset-0 bg-black/30 backdrop-blur-sm'>
      <div className='bg-white p-[20px] rounded-[5px] m-[50px]'>
                  <div>Name</div>
                  <input type="text"  className='border-2 w-[100%] h-[30px] mb-[30px]' onChange={(e)=>{
                      Setname(e.target.value)
                  }}/>
                  <div>Email</div>
                  <input type="text"  className='border-2 w-[100%] h-[30px] mb-[30px]' onChange={(e)=> {
                      Setemail(e.target.value)
                  }} />
                  <div className='flex gap-[20px] justify-center'>
                      <div className='bg-amber-500 w-[20%] p-[10px] border-2 rounded-[5px] flex justify-center' onClick={async() => {
                         await props.updateUser(props.user.id,name,email)
                         props.modal()
                      }}>Update Contact</div>
                      <div className='bg-green-300 w-[20%] p-[10px] border-2 rounded-[5px] flex justify-center' onClick={()=>{
                         props.modal()
                      }}>Close</div>
                  </div>
                </div>
    </div>
  )
}

export default Modal
