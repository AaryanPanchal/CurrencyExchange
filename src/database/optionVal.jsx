import { useEffect, useState } from "react";

export default function optionVal() {
    
const [option , setOptions] = useState("") 

useEffect(() => {
            fetch("https://api.frankfurter.dev/v2/currencies?scope=all")
            .then((res) => res.json())
            .then((data) => setOptions(data))
        }
    , [])

    return option 
}