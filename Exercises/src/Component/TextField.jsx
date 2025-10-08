import React from "react";

const TextField = () => {
  const [text, setText] = useState("");

  function handleChange(e) {
    setText(e.target.value);
  }
  return (
    <>
      <input type="text" value={text} onChange={handleChange} />
      <p> You Typed: {text} </p>
      <button onClick={() => setText("")}>Reset</button>
    </>
  );
};

export default TextField;
