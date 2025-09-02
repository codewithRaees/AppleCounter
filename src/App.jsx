import { use, useState } from "react";
import "./App.css";
import {
  Apple,
  AppleIcon,
  icons,
  MoveLeft,
  MoveRight,
  ShoppingBasket,
} from "lucide-react";
import Basket from "./assets/Basket";

function App() {
  const appleCount = 10;
  const [leftBoxApple, setLeftBoxApple] = useState(appleCount);
  const [rightBoxApple, setRightBoxApple] = useState(leftBoxApple - appleCount);

  return (
    <>
      <h1 className="mb-5">Apple Counter</h1>
      <section className="flex justify-between items-center mt-5">
        <div className="left-box relative flex flex-col justify-center items-center mt-5">
          <div className="top-20 left-5 absolute flex flex-wrap-reverse justify-center w-32 h-10 icons">
            {Array.from({ length: leftBoxApple }).map(() => (
              <p>
                <Apple size={28} color="#ff0000" fill="#ff0000" />
              </p>
            ))}
          </div>
          <Basket
            titleOne={`Basket : ${leftBoxApple}`}
            boxOne={
              <ShoppingBasket
                className="z-1 w-40 h-40 text-blue-400"
                stroke-width="0.5"
              />
            }
          />
        </div>
        <div className="flex gap-5 arrows">
          <button>
            <MoveLeft
              onClick={() => {
                if (rightBoxApple > 0) {
                  setLeftBoxApple(leftBoxApple + 1);
                  setRightBoxApple(rightBoxApple - 1);
                  console.log(rightBoxApple, leftBoxApple);
                }
              }}
              size={40}
            />{" "}
          </button>
          <button>
            <MoveRight
              onClick={() => {
                if (leftBoxApple > 0) {
                  setLeftBoxApple(leftBoxApple - 1);
                  setRightBoxApple(rightBoxApple + 1);
                }
              }}
              size={40}
            />{" "}
          </button>
        </div>{" "}
        <div className="right-box relative flex flex-col justify-center items-center">
          <div className="top-20 left-5 absolute flex flex-wrap-reverse justify-center w-32 h-10 icons">
            {Array.from({ length: rightBoxApple }).map(() => (
              <p>
                <Apple size={28} color="#ff0000" fill="#ff0000" />
              </p>
            ))}
          </div>
          <Basket
            rightBoxApple={rightBoxApple}
            titleTwo={`Basket : ${rightBoxApple}`}
            boxTwo={
              <ShoppingBasket
                className="z-1 w-40 h-40 text-blue-400"
                stroke-width="0.5"
              />
            }
          />
        </div>
      </section>
    </>
  );
}

export default App;
