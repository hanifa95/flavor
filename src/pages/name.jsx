import axios from "axios";
import { useEffect, useState } from "react";

const Name = () => {
  const [name, setName] = useState("");

  const getName = async () => {
    const responce = await axios({
        method: 'GET',
        url: 'https://flavorit-api.p.rapidapi.com/meals',
        params: {name: 'pizza'},
        headers: {
          'x-rapidapi-key': '63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80',
          'x-rapidapi-host': 'flavorit-api.p.rapidapi.com',
          'Content-Type': 'application/json'
        }
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setName(responce.data);
    }
  };

  useEffect(() => {
    getName();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="text-center pt-5 pb-3 text-success">Get Meals by name</h2>

      {name.length > 0 && (
        <>
          <div className="row">
            {name.map((i) => (
              <div className="col-3 ps-5 pt-4 card mb-5 ms-5 bg-success">
                <h5>{i.id}</h5>
                <h3>{i.name}</h3>
                <img src={i.image} alt="" />
                <p>{i.type}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Name;
