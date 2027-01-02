import axios from "axios";
import { useState } from "react";

const App = () => {
  const [items, setItems] = useState([]);

  const api = async () => {
    try {
      const resp = await axios.get(
        "https://www.freepublicapis.com/api/random"
      );

      console.log(resp.data);
      setItems(resp.data);
    } catch (error) {
      console.log("API Error:", error);
    }
  };

  // const [data, setData] = useState([]);  for practice broooo

  // const news =  async ()=>{

  //   const response = await axios.get("")

  //   console.log(response.data);
  //   setData(response.data);
    

  // }

  return (
    <>
      <div>
        <button className="bg-lime-400" onClick={api}>
          Another API
        </button>

        <div>
          {items.map((elem, idx) => (
            <h4 key={idx}>
              API {elem.duration} {idx}
            </h4>
          ))}
        </div>
      </div>
    </>
  );
};

export default App;