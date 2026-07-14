import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser } from '../slice/userSlice'


const User = () => {
  const user =useSelector((state)=>state.users.User)
  console.log(user)

  const dispatch = useDispatch()

const handleDelete=(index)=>{
  const is_confirm = window.confirm("Are you suer you want to delete this user ?")
  if (is_confirm){
      dispatch(deleteUser(index))
  }

}

  return (
    <div>
      {user.map((item ,i)=>(
        <div key={i}>
          <p>Name : {item.name}</p>
          <p>email : {item.email}</p>
          <p>city : {item.city}</p>

          <button onClick={()=>handleDelete(i)}>delete</button>
          <br />
        </div>
      ))}
      <h1>User list</h1>
    </div>
  )
}

export default User
