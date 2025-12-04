import {useState,useEffect} from "react";
import {Link,useNavigate,useParams} from "react-router-dom";

export default function MealDetails() {
    const {id} = useParams();
    const [meal,setMeal] = useState({});
    const [loading,setLoading] = useState(true);
    const navigate = useNavigate();
    useEffect(()=>{
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => {
            setMeal(data.meals[0]);
            setLoading(false);
        });
    },[id]);
    if(loading) return <h2>Loading......</h2>
  return (
    <div>
        <div style={{display:"flex",justifyContent:"flex-end"}}>
            <button onClick={()=>navigate(-1)}><b>Back</b></button>
        </div>
        <h2>{meal.strMeal}</h2>
        <div>
            <img src={meal.strMealThumb} alt={meal.strMeal} style={{width:"300px"}}/>
            <h3>Category : {meal.strCategory}</h3>
            <h3>Area : {meal.strArea}</h3>
            <p><strong>Instructions : </strong>{meal.strInstructions}</p>
            <h3>Ingredients :</h3>
            {Array.from({length:30}).map((_,i)=>{
                const ingredient = meal[`strIngredient${i+1}`];
                const measure = meal[`strMeasure${i+1}`];
                return ingredient ? <li key={i}>{ingredient}-{measure}</li> : null;
            })}
        </div>   
    </div>
  );
}
