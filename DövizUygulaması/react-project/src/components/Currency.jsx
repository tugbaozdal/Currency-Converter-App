import React, { useState } from 'react'
import '../css/currency.css'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import axios from 'axios';

let BASE_URL="https://api.freecurrencyapi.com/v1/latest";
let API_KEY="fca_live_6r2wHQtROO501qUGdS51SkomoJKB35KFv9ldQIUN";

function Currency() {

  const[amount, setAmount]=useState(0);// girilen değer 
  const [fromCurrency, setFromCurrency]= useState('USD');// çevirilen para birimi
  const[toCurrency, setToCurrency]=useState('TRY'); //çevirdiği para birimi
  const [result, setResult]= useState(0);// sonuç

  const exchange= async ()=>{
    const response= await axios.get(`${BASE_URL}?apikey=${API_KEY}&base_currency=${fromCurrency}`);
    const result= (response.data.data[toCurrency]*amount).toFixed(4);
    setResult(result);
  }

  return (
    <div className='currency-div'>
        <div>
            <h3>DÖVİZ KURU UYGULAMASI</h3>
        </div>

        <div style={{marginTop:'15px'}}>
            <select onChange={(e)=> setFromCurrency(e.target.value)}
            className='from-currency-option'> 
            <option>USD</option>
            <option>EUR</option>
            <option>TRY</option>
        </select>
        <input 
        value={amount}
        onChange={(e)=> setAmount(e.target.value)}
        type="number" className='amount' />


        <FaRegArrowAltCircleRight style={{fontSize:'25px', marginRight:'10px'}} />


        <select 
        onChange={(e)=> setToCurrency(e.target.value)}
        className='to-currency-option'> 
            <option>TRY</option>
            <option>EUR</option>
            <option>USD</option>
        </select>
      <input 
      value={result}
      type="number" className='result' />
        </div>

        <div>
            <button 
            onClick={exchange}
             className='exchange-button'>Çevir</button>
        </div>
        
    </div>
  )
}

export default Currency
