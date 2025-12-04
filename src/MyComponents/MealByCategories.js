import {useState,useEffect} from "react";
import {Link,useNavigate,useParams} from "react-router-dom";

export default function MealByCategories() {
    const [meals,setMeals]  = useState([]);
    const {name} = useParams();
    const navigate = useNavigate();
    useEffect(()=>{
        fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)
        .then(res=> res.json())
        .then(data =>setMeals(data.meals))
    },[name]); 
   
  return (
    <div>
        <div style={{display:"flex",justifyContent:"flex-end"}}>
            <button onClick={()=> navigate(-1)}><b>Back</b></button>
        </div>
        <h2>{name} Meals</h2>
        <div style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
            {meals.map(meal=>(
                          <div 
      key={meal.idMeal}
      style={{border:"2px solid gray",padding:"10px",width:"300px"}}
    >
      <img 
        src={meal.strMealThumb} 
        alt={meal.strMeal} 
        style={{width:"100%"}} 
      />

      <h2>{meal.strMeal}</h2>
      {/* <p>{cat.strCategoryDescription.substring(0,100)}.....</p> */}

      {/* View Food Button */}
      <Link to={`/meal/${meal.idMeal}`}>
        <button style={{marginTop:"10px"}}><b>View Ingredient</b></button>
      </Link>
    </div>
            ))}

        </div>
    </div>
  )
}
