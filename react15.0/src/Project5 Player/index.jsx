import React,{useState} from 'react'
import ReactPlayer from 'react-player'
import './App.css'

const App = () => {
  const playerRef = React.useRef(null)
  const[play,setPlay] = useState(false)
  const[mute,setMute] = useState(false)
  const[volume,setVolume] = useState(0.5)
  const[duration,setDuration] = useState(0)   

  function handlePlayPause(){
    setPlay(!play)
  }

  function handleMuteUnmute(){
    setMute(!mute)
  }
-
  function handleVolumeChange(e){
    setVolume(parseFloat(e.target.value))
  }

  console.log(duration)

  return (
    <div>
      <ReactPlayer 
      ref={playerRef}
      playing={play} 
      muted={mute}  
      volume={volume}
      onDurationChange={(d) => setDuration(d)}
      height="500px" 
      width="100%" 
      src='https://www.youtube.com/watch?v=DdyGfq0-2uo' />
      <div className="controls">
         <div className="leftcontrols">
          <button onClick={handleMuteUnmute}>{mute ? "Unmute" : "Mute"}</button>
          <input min="0" max="1" step="0.1" value={volume} onChange={(e) => handleVolumeChange(e)} type="range"/>
         </div>
        <div className="middlecontrols">
          <button onClick={handlePlayPause}>{play ? "Pause" : "Play"}</button>
        </div>
        <div className="rightcontrols">
          <button>Fullscreen</button>
        </div>
      </div>
    </div>
  )
}

export default App