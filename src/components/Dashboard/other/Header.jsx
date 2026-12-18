import React from 'react'


const Header = (props) => {
const logoutUser = () => {
    localStorage.setItem('loggedInUser', '')
    props.changeUser('')
    // window.location.reload();
    
}   

  return (
    <div className='flex justify-between items-end '>
        <h1 className='text-2xl font-medium text-white '>Hello <br/> <span className='text-3xl font-semibold'>{props.data ? props.data.firstName : 'admin'}👋 </span></h1>
        <button onClick={logoutUser} className='bg-red-500 text-white font-bold py-2 px-5 rounded semirounded hover:bg-red-600'>
            Log Out
        </button>
    </div>
  )
}

export default Header