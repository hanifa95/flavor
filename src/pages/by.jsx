import axios from "axios";
import { useEffect, useState } from "react";

const By = () => {
  const [by, setBy] = useState("");

  const getBy= async () => {
    const responce = await axios({
        method: 'GET',
        url: 'https://flavorit-api.p.rapidapi.com/meals/1',
        headers: {
          'x-rapidapi-key': '63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80',
          'x-rapidapi-host': 'flavorit-api.p.rapidapi.com',
          'Content-Type': 'application/json'
        }
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setBy(responce.data.categories);
    }
  };

  useEffect(() => {
    getBy();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="text-center pt-5 pb-3 text-warning">Get Meals by ID</h2>

      {by.length > 0 && (
        <>
        <div className="row">
        {by.map((i) => (
            <div className="col-3 ps-5 pt-4 card mb-5 ms-5 bg-warning bg-gradient">
              <h5>{i.id}</h5>
              <h3>{i.name}</h3>
              <img src={i.image} alt="img" width={200} />
              <p>{i.categories}</p>
           
            </div>
          ))}
        </div>
       
        </>
      )}
    </div>
  );
};

export default By;