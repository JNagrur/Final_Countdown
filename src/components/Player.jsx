import React, { useState, useRef } from "react";
export default function Player() {
  // const [entertedPlayerName, setEntertedPlayerName] = useState("");
  const [submittedName, setsubmittedName] = useState(null);
  // const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef("");

  // function handleInputChange(event) {
  //   // setSubmitted(false);
  //   setDefaultName(event.target.value);
  // }
  function handleClick() {
    // setSubmitted(true);
    const cleanName = inputRef.current.value.trim();
    // setsubmittedName(defaultName.trim() || null);
    setsubmittedName(cleanName);
    //To empty the input field , we can use this(but the it is Imperative kind of Programming
    // where we change the DOM directly. And It is against the idea of Declarative Programming like React)
    inputRef.current.value = "";
  }
  return (
    <section id="player">
      <h2>Welcome {submittedName ?? "unknown entity"}</h2>
      <p>
        <input type="text" ref={inputRef} defaultValue="" />
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}

/*
(1)
{submittedName ? submittedName: "unknown entity"}==>{submittedName ?? "unknown entity"}
{{submittedName ? '"unknown entity"': null}}==>{submittedName && "unknown entity"}

(2) useRef is very usefull when you want to just read the values.
Thsi way It is an uncontrolled input with a ref.

Other good practices
Use a <form onSubmit> instead of a button onClick, so pressing Enter works too.
Call event.preventDefault() to stop a page reload.
Trim the name and reject empty submissions.
Do not store derived display text in separate state unless you need it; compute it from the submitted value.


(3)We cannot bypass the step of having a separate state liek above 'submittedName' and do this instead
 <h2>Welcome {inputRef.current.value ?? "unknown entity"}</h2>
 because it doesn't work, when this component first time renders , the connection(ref={inputRef}) is not made.
 that happens only when the component rerenders so It throws an error that value is undefined.(as inputRef.current is undefined)
 This can be still be resolved by doing: <h2>Welcome {inputRef.current ? inputRef.current.value ?? "unknown entity"}</h2>
 But when you click on button , heading doesn't change still input field becomes empty, because there is no state to update it(this lien  setsubmittedName(cleanName); might be deleted)
 

 (4)
-->State causes component re-evaluation or re-execution when changed. Should be used for values that are directly reflected in the UI. State shud nt be used for 'behind the scenes'
   values that have no direct UI impact.
-->Refs do not cause component re-evaluation when changed. It can be used to gain direct DOM element access((great for reading values or accessing certain browser APIs.))
*/
