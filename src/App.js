import "./App.css";
import Product from './components/Product';
const App = () => {
  const res = [
    {
      name: "Adarsh",
      age: 26,
      add: "Bahraich",
      dob: "19-09-1998"
    },
    {
      name: "Anmol",
      age: 24,
      add: "Kanpur",
      dob: "19-09-2002"
    },
    {
      name: "Vidhi",
      age: 25,
      add: "Kanpur",
      dob: "19-09-2000"
    },
    {
      name: "Ayushi",
      age: 23,
      add: "delhi",
      dob: "19-09-2002"
    }
  ]
  return (<div className="maindiv">
    <Product items={res} />
  </div>
  );
}

export default App;
