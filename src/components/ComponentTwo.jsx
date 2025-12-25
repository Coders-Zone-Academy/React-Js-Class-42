import React from "react";
import ComponentThree from "./ComponentThree";

const ComponentTwo = ({ greeting, operation }) => {
  return (
    <div>
      <h1>Passing props to component three</h1>
      <ComponentThree greeting={greeting} operation={operation} />
    </div>
  );
};

export default ComponentTwo;
