import React, { useEffect, useState } from 'react'
import dp from './assets/profilepic.png'
import {db} from './configuration/firebase'
import { collection, getDocs, addDoc,deleteDoc,doc,updateDoc } from 'firebase/firestore'
import Modal from './components/modal'

const App = () => {
  
  const [name,Setname] = useState('')
  const [email,Setemail] = useState('')
  const [showmodel,Setshowmodel] = useState(false)
  const [userdata,Setuserdata] = useState([])
  const [displayuserdata,Setdisplayuserdata] = useState([])

  const[modelobjects,Setmodelobjects] = useState(null)
  

  const getuserlist = async() => {
        const data = await getDocs(collection(db,'users'));
        const user_array = data.docs.map((elem) =>{
          return ({
            id: elem.id,
            ...elem.data()})
        })
        console.log(user_array)
        Setuserdata(user_array)
        Setdisplayuserdata(user_array)
    }

  useEffect(() => {
    const fetchdata = async() => {
      await getuserlist()
    }

    fetchdata()
  },[])

  const updateuser = async (id,name,email) => {
  await updateDoc(doc(db,'users',id), {
    name: name,
    email: email
  })

  getuserlist()
}

  return (
    <div className='bg-gray-600 h-screen'>
      <header className=' w-screen flex justify-center bg-gray-600'>
        <div className='bg-white w-[80vw] flex justify-center mt-[10px] rounded-[8px]'>
           <img className='h-[60px] object-cover mr-[15px]' src="data:imagepng;base64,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" alt="" />
           <div className='flex items-center text-[25px] font-bold'>Firebase Contact App</div>
        </div> 
      </header>

      <div className='flex m-[50px] justify-center gap-20'>
       
        <div className=' w-[40%] flex justify-center flex-col'>
          <div className='p-[10px] w-[100%] justify-center flex gap-5'>
            <input type="text" placeholder='Search Contact' className='border-2 text-white border-white p-[7px] rounded-[7px] w-[70%]' onChange={(e)=>{
              
               const filterdata = userdata.filter((elem) => {
                 return elem.name.toLowerCase().includes(e.target.value.toLowerCase())
               })

               Setdisplayuserdata(filterdata)

            }} />
            <button className='h-[50px] w-[50px] rounded-[50%] bg-white text-4xl flex items-center justify-center'>+</button>
          </div>

          <div className='bg-white p-[20px] rounded-[5px] m-[50px]'>
            <div>Name</div>
            <input type="text" value={name} className='border-2 w-[100%] h-[30px] mb-[30px]' onChange={(e) =>{
               Setname(e.target.value)
            }}/>
            <div>Email</div>
            <input type="text" value = {email} className='border-2 w-[100%] h-[30px] mb-[30px]' onChange={(e) => {
               Setemail(e.target.value)
            }} />

            <div className='bg-amber-500 w-[40%] p-[10px] border-2 rounded-[5px]' onClick={() => {
               addDoc(collection(db,'users'),{
                name: name,
                email: email
               })

               getuserlist()
               Setname('')
               Setemail('')
            }}>Add Contact</div>
          </div>
        </div>

        <div className='border-2 w-[40%]'>

          {displayuserdata.map((elem)=>{
            return(<div className='bg-amber-200 m-[30px] p-[10px] pl-[50px] pr-[50px] rounded-[8px] flex justify-between'>
              <img src={dp} className='h-[70px]' alt="" />
            <div>
              <div className='font-bold'>{elem.name}</div>
              <div>{elem.email}</div>
            </div>
            <div className='flex gap-[15px]'>
              <button onClick={async()=>{
                await deleteDoc(doc(db,'users',elem.id))
                getuserlist()
              }}><img src='data:image/png;base64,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' className='h-[40px]' alt="" />
              </button>
              <button onClick={()=>{
                Setmodelobjects(elem)
                Setshowmodel(true)
              }}><img src='data:image/jpeg;base64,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' className='h-[40px]' alt="" />
              </button>
             </div>
             </div>
              )
          })}
        </div>

      </div>
      
      {showmodel && <Modal user={modelobjects} updateUser = {updateuser} modal={() => Setshowmodel(false)}/>}
      
    </div>
  )
}

export default App
