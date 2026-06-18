import React from 'react'

const Signup = () => {
  return (
    <div class="border-red-50">
        <h1>Signup page</h1>
        <input class="outline rounded p-2"
 type="text" placeholder='enter your name' /><br /><br />
        <input class="outline rounded p-2" type="password" placeholder='enter your password' /><br /><br />
        <input class="outline rounded p-2" type="number" placeholder='enter phone no' /><br /><br />
        <input class="outline rounded p-2" type="number" placeholder='enter age' /><br /><br />
        <button class="bg-red-400 outline rounded" >Signup</button>

    </div>
  )
}

export default Signup