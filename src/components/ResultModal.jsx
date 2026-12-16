import { useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";
export default function ResultMode({
  ref,
  targetTime,
  remainingTime,
  onReset,
}) {
  const dialog = useRef();
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      },
    };
  });

  const userLost = remainingTime <= 0;
  //to show remaining time in second and also in 2 decimal points
  const formattedRemainingTime = (remainingTime / 1000).toFixed(2);
  const score = Math.round((1 - remainingTime / (targetTime * 1000)) * 100);

  return createPortal(
    <dialog className="result-modal" ref={dialog} onClose={onReset}>
      {userLost && <h2>Your lost</h2>}
      {!userLost && <h2>Your Score: {score}</h2>}
      <p>
        The target time was <strong>{targetTime}</strong> second
        {targetTime > 1 ? "s" : ""}.
      </p>
      <p>
        You stopped the timer with
        <strong>{formattedRemainingTime} seconds left.</strong>
      </p>
      <form method="dialog" onSubmit={onReset}>
        <button>Close</button>
      </form>
    </dialog>,
    document.getElementById("modal"),
  );
}

/*
Here this onSubmit is called when the dialog is closed. So we have used this to reset the challenge.
But this dialog also closes(without clicking 'Close' button) with 'Esc' button on the keyboard but it doesn't trigger onReset, 
so do this we need onClose on the dialog element which calls onReset even on clicking the 'Esc'.

*/

// import { forwardRef, useImperativeHandle, useRef } from "react";
// const ResultModal = forwardRef(function ResultMode(
//   { result, targetTime },
//   ref,
// ) {
//   const dialog = useRef();
//   useImperativeHandle(ref, () => {
//     return {
//       //this method can be named anything we want
//       open() {
//         dialog.current.showModal();
//       },
//     };
//   });
//   return (
//     <dialog className="result-modal" ref={dialog}>
//       <h2>Your {result}</h2>
//       <p>
//         The target time was <strong>{targetTime}</strong> second
//         {targetTime > 1 ? "s" : ""}.
//       </p>
//       <p>
//         You stopped the timer with <strong>X seconds left.</strong>
//       </p>
//       <form method="dialog">
//         <button>Close</button>
//       </form>
//     </dialog>
//   );
// });
// export default ResultModal;

/*
<form method="dialog"> : Form with method 'dialog' inside the dialog wrapper closes the modal/dialog on click 
of the button inside the form without any logic added.
--> for the dialog to open we need that prop called 'open'(without this the modal is invisible) but it doesn't blur down or make the background light.
It shud be done programatically.(not directly assigning prop like this: <dialog className="result-modal" open>)
For that we are using the ref again. to get hold of this dialog when time is expired.
Here is what happens:
1. useRef() gives you a reference to the actual DOM element.
2. React attaches the <dialog> DOM element to dialog.current.
3. When the timer expires, dialog.current.showModal() directly calls the browser's native dialog API.
4. The browser opens the modal.
Why useRef here?
Because showModal() is an imperative DOM operation. You need direct access to the actual DOM element to call this method.
Notice that opening the dialog doesn't require React to re-render your component.
-->We can use state and make this  <dialog open={dialogIsOpen}> but there is a difference: 
open={dialogIsOpen}	                                   showModal()
Opens the dialog non-modally	                       Opens the dialog modally
Dialog doesn't get the browser's modal backdrop	       Displays the modal backdrop
Background content remains interactive	               Background content becomes inert
Controlled declaratively by React	                   Controlled imperatively through DOM API



-->As this project uses Rect 19, passing the 'ref' prop to the custom component like this and using it in the Child component works.
But prior versions of React, would give Error. For Older versions: check commented lines above.

For this we will import forwordRef function from the react. And it is used to wrap the component.
Then this functional component receives another parameter other than regular props. which is ref and it is assigned to the regular ref again to make the connection
To make the component more stable , we wil use useImperativeHandle() hook s that any chage in the JSX doesn't affect the functionality. Beacause here we are making the connection through 'ref'
and calling the showModal() method in the other component, vut if instead if dialog if i change it to div then the connection breaks. Thats why we can use this hook to include those internal DOM 
methods here(instead of outside the component) and expose those to be called whereever we want.
[To expose a showModal() method that can be called from inside the other component, React's useImperativeHandle Hook must be used. This Hook allows you (= the developer) to expose an API (a collection of methods) from a component to other components.
This useImperativeHandle Hook needs a (forwarded) ref (coming from the component that wants to access the exposed API) as a first input value.
As a second argument, it expects to get a function that must return an object that contains all methods that should be exposed.]
This same can be done with the React 19 also(i.e, the one we do without forwardRef) .
The idea is basically to remove the connection to this component from the outer components and include it within this and then expose the required functions.
Here it will have its own useRef() tomake the connection and then the 'ref'(dialog ref) used in the TimerChallenge component is not directly lined to teh dialog component here but then it is linked to teh useImperative hook(or that ref from another component
refers to the object returned by useImperative hook). Thsi is called exposing component APIs(i.e, dialog browser api which has showModal) via useImeperativeModal()
*/
