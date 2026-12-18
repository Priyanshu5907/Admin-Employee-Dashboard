import React, { useState } from 'react'

const Login = ({ handleLogin }) => {
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();
        handleLogin(email, password);

        console.log("email is: ", email);
        console.log("password is: ", password); 

        setEmail('');
        setPassword('');
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
        <div className='border-2 border-white/10 rounded-xl bg-zinc-900/60 p-20'>
            <form 
            onSubmit={(e) => {
               submitHandler(e) 
            }}
            className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                className='w-full rounded-full border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-xl text-white placeholder-zinc-500 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' type="email" placeholder="Enter your email" 
                />
                <input 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
                className='mt-3 w-full rounded-full border border-zinc-800 bg-zinc-950/60 px-4 py-3 text-xl text-white placeholder-zinc-500 outline-none transition-all duration-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' type="password" placeholder="Enter your password" 
                />
                <button className='w-full mt-5 bg-emerald-600 text-white py-2 px-4 rounded-full text-xl hover:bg-emerald-600'>Log in</button>

            </form>  
        </div>
    </div>
  )
}

export default Login