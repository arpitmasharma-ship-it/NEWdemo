import React from 'react'

function Button(props) {
  return (
    <div>
      <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 cursor-pointer rounded-lg text-lg hover:scale-105 hover:to-orange-600 transition-all duration-300'>
       {/* Shop Now directly likhana ke vajaye app props ka bhi use ker sakta ho okey  like props.content */}
       {props.content}
      </button>
    </div>
  )
}

export default Button
