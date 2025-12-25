import React from "react";
import ComponentTwo from "./ComponentTwo";

const ComponentOne = ({ greeting, operation }) => {
  return (
    <div>
      <h1>passing props to component 2</h1>
      <ComponentTwo greeting={greeting} operation={operation} />
    </div>
  );
};

export default ComponentOne;
