import axios from "axios";
import { useEffect, useState } from "react";

const Health = () => {
  const [health, setHealth] = useState("");

  const getHealth = async () => {
    const responce = await axios({
      method: "GET",
      url: "https://flavorit-api.p.rapidapi.com/health",
      headers: {
        "x-rapidapi-key": "63badcced2msh17a9198c3878be3p15b6a0jsnb81acb032f80",
        "x-rapidapi-host": "flavorit-api.p.rapidapi.com",
        "Content-Type": "application/json",
      },
    });
    console.log(responce.data);
    if (responce.status == 200) {
      setHealth(responce.data);
    }
  };

  useEffect(() => {
    getHealth();
  }, []);

  return (
    <div className="container-fluid">
      <h2 className="text-center pt-5 pb-3">Get Health</h2>

      {health.length > 0 && (
        <>
          <div className="row">
            {health.map((i) => (
              <div className="col-3 ps-5 pt-4 card mb-5 ms-5 bg-light">
                <h5>{i.status}</h5>
                <h3>{i.message}</h3>
            
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Health;
