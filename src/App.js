import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";
import MealCategories from "./MyComponents/MealCategories";
import MealByCategories from "./MyComponents/MealByCategories";
import MealDetails from "./MyComponents/MealDetails";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MealCategories/>}/>
        <Route path="/categories/:name" element={<MealByCategories/>}/>
        <Route path="/meal/:id" element={<MealDetails/>}/>
      </Routes>
    </Router>
    
  );
}

export default App;
