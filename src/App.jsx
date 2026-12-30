//add a swap currency button
// try to use prop so that we dont need to harcode the options in dropdown list
import { useState } from 'react'
import FromList from './dropdown-lists/from.jsx'
import ToList from  './dropdown-lists/to.jsx'
import { useEffect } from 'react'
import optionVal from './database/optionVal.jsx'

export default function mainModule() {
 
const[FromCurr , SetFromCurr] = useState("")
const[ToCurr , SetToCurr] = useState("")
const[click, Setclick]=useState(false) 
const[value , Setvalue]=useState(0)
const[result , Setresult] =useState("")
const[loading , setloading] = useState(false)

const format = (n) =>
  Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

function FindValue(e) {
  const {value} = e.currentTarget
  Setvalue(value)
}

function ToggleFrom(e){
  const {value} = e.currentTarget 
  SetFromCurr(value) ; 
}

function ToggleTo(e){
  const {value} = e.currentTarget 
  SetToCurr(value) ; 
}

useEffect( () => {
if (!FromCurr || !ToCurr) return;
if (FromCurr === ToCurr) return Setresult("error: same values added") ;
if (value === 0 ) return Setresult("error: enter valid value")
setloading(true)
fetch(`https://api.frankfurter.dev/v2/rate/${FromCurr}/${ToCurr}`)
.then((response) => response.json())
.then((data , FinalAmt) => {const converted = (FinalAmt = data.rate * value).toFixed(2)
  Setresult(`${FromCurr} to ${ToCurr} is ${format(converted)}`)
  })
  .finally(() => setloading(false))
}, [click])

function toggleClick(){
  Setclick((prev) => !prev); 
}

function Swap() {
  SetFromCurr(ToCurr)
  SetToCurr(FromCurr)
}
const option = optionVal() ;

return(
<>
 <div className="mainArea">
  <h1 id="h1">currency converter </h1>
    <FromList id="FromList" onChange={ToggleFrom} option={option}/>
    <button type="button" id="swap-btn" onClick={Swap} >⇅</button>
    <ToList id="ToList" onChange={ToggleTo}/>
    <label for="value">value</label>
    <input type="text" id="value" onChange={FindValue} />
    <button id="convert-btn" type="button" disabled={loading}
    onClick={toggleClick} >
      get exchange value
    </button> 
    <p id="result" aria-live="polite" >{result}</p> 
 </div>
</>
)

}