import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setUsers } from '../slice/userSlice'

const Home = () => {
  const [ formData ,setFormData ] = useState({
    name : '',
    email : '',
    city : '',

  })
    const dispatch = useDispatch()

  const handleChange=(e)=>{
    const {name , value} = e.target;
    setFormData({...formData , [name] : value})
  }

  const handleSubmit = (e)=>{
    e.preventDefault()
    alert("User created")
    dispatch(setUsers(formData))
    setTimeout(()=>{
    navgate("/users")
    },2000)
  }

  return (
    <div>
      <h1>create user</h1>

      <form onSubmit={handleSubmit}></form>
      <form action="">
      <label htmlFor="">Name :</label>
      <input 
      type="text" 
      placeholder='Enter your name'
      name='name'
      value={formData.name}
      onChange={handleChange}
      /> <br /> <br />


       <label htmlFor="">email:</label>
      <input 
      type="text" 
      placeholder='Enter your email'
      name='email'
      value={formData.email}
      onChange={handleChange}
      /> <br /> <br />

       <label htmlFor="">city :</label>
      <input 
      type="text" 
      placeholder='Enter your city'
      name='city'
      value={formData.city}
      onChange={handleChange}
      /> <br /> <br />

      <button type='submit'>submit</button>
      </form>
      
    </div>
  )
}

export default Home
