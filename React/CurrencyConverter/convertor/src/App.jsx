import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const selectTable = ['A','B','C'];
  
  const [table,setTable] = useState('A');
  const [rates,setRates] = useState([]);
  const [top,setTop] = useState([]);
  const [code,setCode] = useState('')
  const [currency,setCurrency] = useState('')
  const [mid,setMid] = useState('')

  const [date,setDate] = useState('')
  const [date1,setDate1] = useState('')
  const [date2,setDate2] = useState('')
  const [date3,setDate3] = useState('')

  const [selectCurrentSection,setSelectCurrentSection] = useState(false)
  const [dateCurrency,setdateCurrency] = useState(false)
  const [isSelect,setIsSelect] = useState(false)
  const [isSelect2,setIsSelect2] = useState(false)
  const [dateCurrencySection,setDateCurrencySection] = useState(false)



  useEffect(()=>{
    const fetchTable = async () => {
      try{
        const response = await fetch(`https://api.nbp.pl/api/exchangerates/tables/${table}/`);
        const data = await response.json();
        setRates(data[0].rates)
      }catch(error){
        console.error(error)
      }
    };
    fetchTable();
  },[table]);

  useEffect(()=>{
    const fetchTable = async () => {
      try{
        const response = await fetch(`https://api.nbp.pl/api/exchangerates/rates/${table}/${code}/${date1}/${date3}/`);
        const data = await response.json();
        setTop(data);
      }catch(error){
        console.error(error);
      }
    }
    fetchTable();
  }, [table]);
  return (
    <>
      <section className="buttons">
        <button onClick={()=>{setSelectCurrentSection(true); setdateCurrency(false); setIsSelect(true); setIsSelect2(false)}} className={isSelect ? "active" : ""}>Current List</button>
        <button onClick={()=>{setdateCurrency(true); setSelectCurrentSection(false); setIsSelect2(true); setIsSelect(false)}} className={isSelect2 ? "active" : ""}>Current Date</button>
      </section>
      {selectCurrentSection && 
        <section>
          <section className='selectCurrent'>
            <h2>Select table: </h2>
            <select id="tableSelect" onChange={(e)=>{setTable(e.target.value)}}>
              {selectTable.map((tab,index)=>
                <option key={index} value={tab}>{tab}</option>
              )}
            </select>
            <h2>Select currency: </h2>
            <select id="currentSelect" value={code} onChange={(e)=>{
                const found = rates.find((walut)=> walut.code === e.target.value)
                setCode(e.target.value);
                setCurrency(found ? found.currency : '');
                setMid(found ? (found.mid ?? found.bid ?? '') : '')}}
            >
              <option value="">Select currency</option>
              {rates.map((walut,index)=>
                <option key={walut.code ?? index} value={walut.code}>{walut.code}</option>
              )}
            </select>
          </section>
          <section className="informationCurrency">
            <section className='info'>
              <h1>{code}</h1>
              <h2>{currency}</h2>
              <h2>{mid}</h2>
            </section>
          </section>
        </section>
      }

      {dateCurrency && 
        <section className='currencies-date'>
          <section className="selectTab">
            <section className="date">
              <p>Start date</p>
              <input type="date" onChange={(e)=>{setDate(e.target.value)}} />
              <p>End date</p>
              <input type="date" onChange={(e)=>{setDate2(e.target.value)}} />
              <button onClick={()=>{
                setDate1(date); 
                setDateCurrencySection(!dateCurrencySection);
                setDate3(date2)
              }}>Check</button>
            </section>

          </section>            
            {dateCurrencySection && 
              <section className='dateCurrencySection'>
                  <h1>Start: {date1}; End: {date3}</h1>

              </section>
            }
        </section>
      }
    </>
  )
}

export default App
