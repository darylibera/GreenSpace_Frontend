import React from 'react'
import PlantForm from '../components/PlantForm'



const AddPlant = () => {
  return (
     <main  className="bg-[url('https://img.magnific.com/premium-photo/top-view-green-plant-shadow-sand-brown-color-background-flat-lay-minimal-summer-concept-top-view_115594-2593.jpg?semt=ais_hybrid&w=740&q=80')] bg-cover bg-no-repeat bg-center">
      <div className=" z-10 pt-25  px-4 pb-16  flex justify-center md:flex-row gap-10 bg-linear-to-br from-black to-transparent">
        <PlantForm />
      </div>
    </main>
  )
}

export default AddPlant