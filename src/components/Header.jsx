import "../App.css";

export default function Header() {
  const cities = ["Lisbon", "Paris", "Sydney", "San Francisco"];

  return (
    <header className="Header">
      <nav>
        {cities.map((city) => (
          <button key={city} type="button" className="city-link">
            {city}
          </button>
        ))}
      </nav>
    </header>
  );
}
