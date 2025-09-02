import React from "react";

const Basket = ({ boxOne, titleOne, titleTwo, boxTwo, rightBoxApple }) => {
  return (
    <>
      {boxOne}
      <p className="text-2xl">
        {titleOne} {boxOne === 10 && "(Full)"}
      </p>
      {boxTwo}
      <p className="text-2xl">
        {titleTwo} {rightBoxApple === 10 && "(Full)"}
      </p>
    </>
  );
};

export default Basket;
