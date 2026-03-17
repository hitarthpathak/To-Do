import { useState, useEffect } from "react";
import To_Do_Input_Box from "./components/To_Do_Input_Box";
import To_Do_List from "./components/To_Do_List";

function App() {

  const [to_do, set_to_do] = useState(JSON.parse(localStorage.getItem("react-to-do-list")) || []);

  useEffect(() => {
    localStorage.setItem("react-to-do-list", JSON.stringify(to_do));
  }, [to_do, set_to_do]);

  return (

    <>

      <To_Do_Input_Box to_do={to_do} set_to_do={set_to_do} />

      <hr />

      <To_Do_List to_do={to_do} set_to_do={set_to_do} />

    </>

  );

};

export default App;