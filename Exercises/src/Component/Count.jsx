// Today We Learn
// React Hook
// UseState

import React, { useState } from "react";

const Count = () => {
  const [count, setCount] = useState(0);

  function handleclick() {
    setCount(count + 1);
  }

  return (
    <>
    <h1>Count: {count}</h1>
    <button onClick={handleclick} >
      You pressed me increase count
    </button>
  </>
  );

};

export default Count;
