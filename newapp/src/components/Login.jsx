import React from 'react'

const Login = () => {
  return (
    <div>
        <h1>Login page</h1>
        <input class="rounded outline p-2"type="email" placeholder="enter your gmail" /><br /><br />
        <input class="rounded outline p-2"type="password" placeholder="enter your password" /><br /><br />
        <button class="rounded outline p-2">Login</button>
    </div>
  )
}

export default Login