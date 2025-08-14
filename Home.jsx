import React from 'react'
import Hero from '../components/Hero'
import FeatureDestination from '../components/FeatureDestination'
import Exclusive from '../components/Exclusive'
import Testimonial from '../components/Testimonial'
import Newsletter from '../components/Newsletter'

const Home = () => {
  return (
    <>
        <Hero/>
        <FeatureDestination/>
        <Exclusive/>
        <Testimonial/>
        <Newsletter/>
    </>
  )
}

export default Home