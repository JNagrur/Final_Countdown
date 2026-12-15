export default function ResultMode({ ref, result, targetTime }) {
  return (
    <dialog className="result-modal" ref={ref}>
      <h2>Your {result}</h2>
      <p>
        The target time was <strong>{targetTime}</strong> second
        {targetTime > 1 ? "s" : ""}.
      </p>
      <p>
        You stopped the timer with <strong>X seconds left.</strong>
      </p>
      <form method="dialog">
        <button>Close</button>
      </form>
    </dialog>
  );
}

// import { forwardRef } from "react";
// const ResultModal = forwardRef(function ResultMode(
//   { result, targetTime },
//   ref,
// ) {
//   return (
//     <dialog className="result-modal" ref={ref}>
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
Then this functional component receives another parameter other than regular props. which is ref and it is assigned to the regular ref again to make the connection of the useRef; 

*/
