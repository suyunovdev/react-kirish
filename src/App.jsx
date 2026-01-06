import React from "react";
import User from "./User";

function App() {
  // function declaration
  // function expression
  // arrow function

  // let func = function () {
  //   return console.log("Salom");
  // };
  // func();
  // function hisob() {
  //   return alert("salom");
  // }
  // hisob();
  // let hisobla = (a, b) => {
  //   return a + b;
  // };
  // console.log(hisobla(3, 5));

  return (
    <div>
      <User color="red" name="Diyor" age="30" jobs="IT" surname="Azimov" />
    </div>
  );
}

export default App;
