import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Meals from "./pages/meals";
import Health from "./pages/health";
import Name from "./pages/name";
import Category from "./pages/category";
import By from "./pages/by";
import Random from "./pages/random";
import All from "./pages/all";


function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Meals/>}></Route>
          <Route path="health" element={<Health/>}></Route>
          <Route path="name" element={<Name/>}></Route>
          <Route path="category" element={<Category/>}></Route>
          <Route path="by" element={<By/>}></Route>
          <Route path="random" element={<Random/>}></Route>
          <Route path="all" element={<All/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
