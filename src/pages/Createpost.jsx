import React from 'react'

const Createpost = () => {
  return (
    <section className='create-post-section'>
      <h1>Create post</h1>
      <form action="">

        <input type="file" name='image' accept='image/*' />
        <input type="text" name='caption' placeholder='' required/>
        <button type='submit'>Submit</button>
      </form>
     

    </section>
  )
}

export default Createpost
