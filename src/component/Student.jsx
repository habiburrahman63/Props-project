import React from 'react'

const Student = (props) => {
    const{Name, Age} = props.detels
  return (
    <div className='studentDetels'>
      <h1>Student Name: {Name}</h1>
      <h1>Student Age: {Age}</h1>
    </div>
  )
}

export default Student

