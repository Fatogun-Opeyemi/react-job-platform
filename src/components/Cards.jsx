// import React from 'react'
import PropTypes from "prop-types"

const Cards = ({children, bg='bg-gray-100' , text='text-white'}) => {
  return (
    <>
        <div className={`${bg} ${text} p-6 rounded-lg shadow-md `} > {children}</div>
    </>
  )
}

Cards.propTypes = {
    children : PropTypes.string.isRequired,
    bg : PropTypes.string.isRequired,
    text : PropTypes.string.isRequired
}

export default Cards