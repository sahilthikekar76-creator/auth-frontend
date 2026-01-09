import React from 'react'

const AuthCard = ({title,children}) => {
  return (
    <div className='w-full max-w-md p-8 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl '>
      <h1 className='text-3xl font-sans text-white text-centre mb-6'>{title}</h1>
      {children}
    </div>
  )
}

export default AuthCard
