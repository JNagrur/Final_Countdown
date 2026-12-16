import { useState, useRef } from "react";
import ResultModal from "./ResultModal";

export default function TimerChallenge({ title, targetTime }) {
  // const [timerExpired, setTimerExpired] = useState(false);
  // const [timerStarted, setTimerStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(targetTime * 1000);
  const timer = useRef();
  const dialog = useRef();

  function handleStart() {
    // timer.current = setTimeout(() => {
    //   setTimerExpired(true);
    //   dialog.current.open();
    // }, targetTime * 1000);
    // setTimerStarted(true);

    //to know the remaining time we need setIntenal, setTimeout doesn't give that. We will call this every 10 mili seconds to keep track of teh time.
    timer.current = setInterval(() => {
      setTimeRemaining((prevTime) => prevTime - 10);
    }, 10);
  }

  //manually stopping the timer
  function handleStop() {
    // clearTimeout(timer.current);
    dialog.current.open();
    clearInterval(timer.current);
  }

  const timerIsActive = timeRemaining > 0 && timeRemaining < targetTime * 1000;

  //we have to stop the timer even when it is expired even though stop is not clicked so
  if (timeRemaining <= 0) {
    clearInterval(timer.current);
    dialog.current.open();
  }

  function handleReset() {
    setTimeRemaining(targetTime * 1000);
  }

  return (
    <>
      <ResultModal
        ref={dialog}
        remainingTime={timeRemaining}
        targetTime={targetTime}
        onReset={handleReset}
      />
      <section className="challenge">
        <h2>{title}</h2>
        <p className="challenge-time">
          {targetTime} second{targetTime > 1 ? "s" : ""}
        </p>
        <p>
          <button onClick={timerIsActive ? handleStop : handleStart}>
            {timerIsActive ? "Stop" : "Start"} Challenge
          </button>
        </p>
        <p className={timerIsActive ? "active" : undefined}>
          {timerIsActive ? "Time is running..." : "Timer inactive"}
        </p>
      </section>
    </>
  );
}

/*
Although everything works finw in here. We can optimize where thebResultModal is rendered. 
Like here in JSX it is placed above the 'challenge' section. But then it sometimes can create the styling problem. So we can include this in the index.html or main root.
For this we need PORTAL i.e, createPortal from the 'react-dom'. for implementation check ResultModal component.(just wrap the JSX with this function)
This createPortal teleports the dialog or modal in the different place in DOM. So that it is not deeply nested in our content but be relatively close to the root of the body. 
It is helful for accessability reasons also.

*/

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
