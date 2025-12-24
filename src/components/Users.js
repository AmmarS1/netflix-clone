import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'
import './users.css'
function Users() {
    const [users, setUsers] = useState([])
    const [loader,setLoader]=useState(false)
    const [error,setError]=useState(false)
    const [selectedUserId,setSelectedUserId] = useState(null)
    const fetchUsers = ()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(res => setUsers(res.data))
        .catch(err => setError(err))
    }
   useEffect(() => {
    fetchUsers()
   }, [loader])
   
  return (
    <div>
          <button className='text-white' onClick={()=>setLoader(!loader)}>
            click me
        </button>{
users.map((user,index)=>{
    return (
    <div key={index}>
      
    <p className='username text-white' onClick={()=>{setSelectedUserId(user.id)}}>{user.name}</p>
    {selectedUserId === user.id && <div className='details-box'>
        <p><strong>Email:</strong> {user.email}</p>
        </div>
    
    }
    </div>)

})
}</div>
  )
}

export default Users