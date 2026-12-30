import optionVal from "../database/optionVal"

export default function FromList(props) {
return (
<>
  <label>from </label>
    <select id={props.id} name="currency" onChange={props.onChange} >
        <option value="" > choose a currency </option>
        <option value="INR">Indian Ruppee</option>
        <option value="USD">American Dollar</option>
        <option value="EUR">euro</option>
        <option value="JPY">Japanese Yen</option>
        <option value="AED">United Arab Emirates Dirham</option>
        <option value="CNY">Chinese Renminbi Yuan</option>
  </select>
</>
)
}

