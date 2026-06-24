import React from 'react'

const Card = ( { user, age } ) => {
    console.log(user, age);
  return (
    <div className='Card'>
        <img src='https://images.unsplash.com/photo-1773328781225-4d9f268510fa?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' alt=''/>
        <h1>Hello, {user}!</h1>
        <p>This is a simple card component,its getting started</p>
        <button>show more</button>
    </div>
  )
}

export default Card