let resultBox = document.querySelector("#Value") ;
let uurl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"
let EBtn = document.querySelector("#exchangeBtn") ;
let Rate ;
let userEntry = document.querySelector("#userEntry") ;
    let NewValue = userEntry.valueAsNumber ; 

const GetCurrencyExchange = async() => {
    let response = await fetch(uurl);
    let exchangeData = await response.json();
    
     Rate = exchangeData.eur.inr
    console.log(Rate)
    
    // console.log(exchangeData)    
    NewValue = NewValue*Rate ; 
    console.log(NewValue)
}

GetCurrencyExchange()

EBtn.addEventListener("click" , () => {
    resultBox.innerText = `inr to usd Exchange value is ${NewValue}`
})


