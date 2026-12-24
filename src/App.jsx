import { useState } from 'react'
import FromList from './dropdown-lists/from.jsx'
import ToList from  './dropdown-lists/to.jsx'
import { useEffect } from 'react'

export default function mainModule() {
 
const[FromCurr , SetFromCurr] = useState("")
const[ToCurr , SetToCurr] = useState("")
const[click, Setclick]=useState(false) 

function toggleClick(){
  Setclick(!click);
}
function ToggleFrom(e){
 
  SetFromCurr(e.target.value) ;
}

function ToggleTo(e){

  SetToCurr(e.target.value) ;
}

useEffect( () => {
    if (!FromCurr || !ToCurr) return;
fetch(`https://api.frankfurter.dev/v2/rate/${SetFromCurr}/${SetToCurr}`)
.then((response) => response.json())
.then((data) => console.log(data.rate))
}, [Setclick])

return(
<>
 <div className="mainArea">
  <h1 id="h1">currency converter </h1>
    <FromList id="FromList" onClick={ToggleFrom}/>
    <ToList id="ToList" onClick={ToggleFrom}/>
    <label for="value">value</label>
    <input type="text" id="value"/>
    <button id="convert-btn" type="button" onClick={toggleClick}>get exchange value</button> 
 </div>


</>
)

}