import { useState } from "react"

import Header from "./components/Header";
import Results from "./components/Results";
import UserInput from "./components/UserInput";

function App() {
  const [UserInput, setUserInput] = useState({
      initialInvestment: 10000,
      annualInvestment: 1200,
      expectedReturn: 6,
      duration: 10
  });
  
  function handleChange(inputIdentifier, newValue) {
      setUserInput(prevUserInput => {
          return {
              ...prevUserInput,
              [inputIdentifier]: +newValue
          }
      });
  }
  return (
    <>
      <Header />
      <UserInput userInput={UserInput} onChange={handleChange}  />
      <Results input={UserInput} />
    </>
  )
}

export default App
