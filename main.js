//  make the async function again 
// remove the Ebtn 
// modify addEventlistener 
//add commas to final answer 


let resultBox = document.querySelector("#resultBox") 
let ExchangeBtn = document.querySelector("#exchangeBtn") 
let To = document.querySelector("#ToCurr") 
let from = document.querySelector("#FromCurr")
// let uurl = "https://api.frankfurter.dev/v1/latest?base=USD&symbols=INR";

let Input = document.querySelector("#amount")


const GetCurrencyExchange = async () => {
  let toCurrency = To.value;
  let fromCurrency = from.value;
  let inputVal = parseFloat(Input.value);

  const uurl = `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`;

  try {
    let response = await fetch(uurl);
    let finalResponse = await response.json();
    let rate = finalResponse.rates[toCurrency];
    let result = rate * inputVal;
    console.log(result);
    resultBox.innerText = `${fromCurrency} to ${toCurrency} is ${result}` ;
  } catch (err) {
    console.log("api not found", err);
  }
};

ExchangeBtn.addEventListener("click", GetCurrencyExchange);