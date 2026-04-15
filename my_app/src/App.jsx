
import './App.css'
import Greetings from './components/Greetings'

import Counterfn from './components/Counterfn'
import Count from './Components/Count'
import Textchange from './Components/Textchange'
import Company from './Components/Company'
Company
function App() {
  
const username ='haya' 
  return (
    <>
      <Greetings name={username }/>
     
      <Counterfn />
        <Count />

         <Textchange />
          <Company />

    </>
  )
}

export default App
