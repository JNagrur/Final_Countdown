import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, targetTime }) {
  const [timerExpired, setTimerExpired] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);
  const timer = useRef();
  const dialog = useRef();

  function handleStart() {
    timer.current = setTimeout(() => {
      setTimerExpired(true);
      dialog.current.showModal();
    }, targetTime * 1000);
    setTimerStarted(true);
  }

  function handleStop() {
    clearTimeout(timer.current);
  }

  return (
    <>
      <ResultModal ref={dialog} result="lost" targetTime={targetTime} />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerStarted ? handleStop : handleStart}>
            {timerStarted ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerStarted ? "active" : undefined}>
          {timerStarted ? "Time is running..." : "Timer inactive"}
        </p>
      </section>
    </>
  );
}

/*
(1)
Here for clearing the Time interval:
let timer;
 function handleStart() {
   timer=setTimeout(() => {
      setTimerExpired(true);
    }, targetTime * 1000);
    setTimerStarted(true);
  }
        
  and then 

  function handleStop(){
     clearTimeout(timer)
  }
 doesn't always work. Beacause when we click on button and handleStart is called due to state function the component re-renders do the 'timer' variable
 re-creates. 

-->If i create the variable outside the component(so that it doesn't re-creates for every re-render) It works. But then
when i click to tw levels(eg: easy, not easy) whatever is clicked second time overrides the first one as this variable is outside.

So we have to use 'ref' here.
and then the 'timer' will be component instance specific.
For every component instance will have its own timer variable created.
Also like generaö variables, it will not be created everytime the component is re-rendered. 
Like states , for this also the value will be stored(not lost)/backed up when the component is re-evaluated.

This is the ebst real time usage of 'ref' : like when there is no direct impact on UI because of this. But we need to read a value like timers. 
and manage such that it is not reset when the Component is re-rendered.
*/
