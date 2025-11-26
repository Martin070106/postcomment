import { useEffect, useState } from 'react'
import '../App.css'
const ListaKomponens = ({ elemek }) => (
  <ol>
    {elemek.map((elem, index) => (
      <li key={index}><b>{elem.title}</b><br/><br/>
      {elem.body} <br/><br/>
      </li>
    ))}
  </ol>
);
export const Posztok = () => {
  const [adatok, setAdatok] = useState([]);

  useEffect(() => {
    fetch('https://harmadik.sulla.hu/Post')
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdatok(tartalom));
  }, [])

  return (
     <div>
      <h1>Posztok</h1>
    <div className="container">
      <div className="row m-5 p-5 border">
        <ListaKomponens elemek={adatok} />
      </div>
    </div>
    </div>
  )
}