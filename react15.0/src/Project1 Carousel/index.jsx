import React, { useState } from 'react'

const App = () => {

  const images = [
    "https://static.vecteezy.com/system/resources/thumbnails/026/748/310/small_2x/psychic-waves-experimentation-psychedelia-and-bold-mental-emotional-and-spiritual-journey-journey-into-wellness-with-psychic-waves-generative-ai-illustration-free-photo.jpg",
    "https://wallpapers.com/images/hd/movie-poster-background-2y16qwuciwb2lfq7.jpg",
    "https://img.freepik.com/premium-photo/retro-cinema-retro-cinema-backdrop-vintage-movie-posters-bac-creative-design-live-stream-background_1020495-188226.jpg"]

    const[currentIndex,setCurrentIndex] = useState(0)

    function handleNext(){
      setCurrentIndex((currentIndex+1)%images.length)
    }

    function handlePrev(){
      setCurrentIndex((currentIndex-1 + images.length)%images.length)
    }

  return (
    <div>
      <img src={images[currentIndex]} height={'500px'} width={'500px'}/>
      <button onClick={handlePrev}>Prev</button>
      <span>{currentIndex}</span>
      <button onClick={handleNext}>Next</button>
    </div>
  )
}
export default App