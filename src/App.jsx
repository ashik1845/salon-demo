import { useEffect, useState } from 'react';
import client from './sanityClient';
import { urlFor } from './imageUrlBuilder';
import './App.css';

function App() {
  const [cards, setCards] = useState([]);

  useEffect(() => {
    client
      .fetch(`*[_type == "card"]{_id, title, description, image}`)
      .then((data) => setCards(data))
      .catch(console.error);
  }, []);

  return (
    <div className="App">
      <h1>Salon Cards</h1>
      <div className="card-container">
        {cards.map((card) => (
          <div className="card" key={card._id}>
            {card.image && (
              <img src={urlFor(card.image).width(300).url()} alt={card.title} />
            )}
            <h2>{card.title}</h2>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
