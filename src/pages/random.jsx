import axios from "axios";
import { useEffect, useState } from "react";

const Random = () => {
  const [random, setRandom] = useState("");

  const getRandom = async () => {
    const responce = await axios({
        method: 'GET',
        url: 'https://flavorit-api.p.rapidapi.com/meals/random',
        headers: {
          'x-rapidapi-key': '63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80',
          'x-rapidapi-host': 'flavorit-api.p.rapidapi.com',
          'Content-Type': 'application/json'
        }
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setRandom(responce.data.categories);
    }
  };

  useEffect(() => {
    getRandom();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="text-center pt-5 pb-3">Get by Random</h2>

      {random.length > 0 && (
        <>
        <div className="row">
        {random.map((i) => (
            <div className="col-3 ps-5 pt-4 card mb-5 ms-5 bg-light">
              <h5>{i.id}</h5>
              <h3>{i.name}</h3>
              <img src={i.image} alt="" />
           
            </div>
          ))}
        </div>
       
        </>
      )}
    </div>
  );
};

export default Random;