import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
const CardKomponens = ({ kommentek }) => (
  <div className="card-container">
    {kommentek.map((comment, index) => (
      <div className="card" key={index}>
        <div className="card-body">
          <h4 className="card-title">
            {comment.name} - <a href={`mailto:${comment.email}`}>{comment.email}</a>
          </h4>
          <p className="card-text">{comment.body}</p>
          <Link className="card-link" to={"/egykomment/" + comment.id}>
            <i className="bi bi-eye"></i>Részletek
          </Link>
        </div>
      </div>
    ))}
  </div>
);
export const Home = () => {
  const [adatok, setAdatok] = useState([]);

  useEffect(() => {
    fetch('https://harmadik.sulla.hu/Comment')
    .then((res) => (res.ok? res.json() : []))
    .then((tartalom) => setAdatok(tartalom));
  }, [])

  return (
     <div>
      <h1>Kommentek</h1>
    <div className="container">
      <div className="row m-5 p-5 border">
        <CardKomponens kommentek={adatok} />
      </div>
    </div>
    </div>
  )
}
