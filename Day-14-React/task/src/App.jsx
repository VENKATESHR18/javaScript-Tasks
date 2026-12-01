import { useEffect, useState } from "react";
import Timer from "./TImer";

const App = () => {
  const [showDatas, setShowDatas] = useState([]);

  const fetchDatas = async () => {
    try {
      const res = await fetch(
        "https://dummyjson.com/products?limit=3"
      );

      const parseData = await res.json();

      setShowDatas(parseData.products);
    }
    catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchDatas();
  }, []);

  return (
    <>
      <Timer />

      <h1>Product List</h1>

      <h3>Total products: {showDatas.length}</h3>

      {showDatas.map((e) => (
        <div key={e.id}>
          <img
            src={e.thumbnail}
            alt={e.title}
            width="100"
          />

          <h2>{e.title}</h2>
          <p>{e.price}</p>
        </div>
      ))}
    </>
  );
};

export default App;