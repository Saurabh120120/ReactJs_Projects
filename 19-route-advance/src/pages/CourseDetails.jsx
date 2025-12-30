import React from 'react'
import { useParams } from 'react-router'

const CourseDetails = () => {

    const courseId=useParams()


  return (
    <div>
      <h1>{courseId.id} Course Details</h1>
    </div>
  )
}

export default CourseDetails
