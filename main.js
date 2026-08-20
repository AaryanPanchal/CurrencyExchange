let resultBox = document.querySelector("#Value") ;
let uurl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"
let EBtn = document.querySelector("#exchangeBtn") ;
let Rate ;
let userEntry = document.querySelector("#userEntry") ;
let currency = document.querySelector("#currency") ;
let exchangeData ;

const GetCurrencyExchange = async() => {
    let response = await fetch(uurl);
    exchangeData = await response.json();
    Rate = exchangeData.eur.inr
    // console.log(Rate)
    // console.log(exchangeData)   
}

GetCurrencyExchange()

EBtn.addEventListener("click" , () => {
    let UserCurrency = currency.value
    let NewValue = userEntry.valueAsNumber ;
    NewValue = NewValue*Rate ; 
    resultBox.innerText = ` Eur to ${UserCurrency} Exchange value is ${Math.round(NewValue)}`
    // console.log(NewValue)
})


currency.addEventListener("click" , () => {
    let UserCurrency = currency.value ; 
    // console.log(UserCurrency)
    Rate = exchangeData?.eur?.[UserCurrency] ;
    
    // console.log(Rate)
})


