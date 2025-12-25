import React from "react";

const ComponentThree = ({ greeting, operation }) => {
  return (
    <div>
      <h1>passing props</h1>
      <h2>{greeting}</h2>
      <button type="button" onClick={operation}>
        show result
      </button>
    </div>
  );
};

export default ComponentThree;
