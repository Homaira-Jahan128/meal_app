import {useState,useEffect} from "react";
import {Link,useNavigate} from "react-router-dom";

export default function MealCategories() {
    const [categories,setCategories] =useState([]);
    const navigate = useNavigate();

    useEffect(()=>{
        fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
        .then(res => res.json())
        .then(data => setCategories(data.categories))
     
    },[]);
   
  return (
    <div>
        <h2>Meal Categories</h2>
        <div style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
            {categories.map(cat =>(
                <div 
      key={cat.idCategory}
      style={{border:"2px solid gray",padding:"10px",width:"300px"}}
    >
      <img 
        src={cat.strCategoryThumb} 
        alt={cat.strCategory} 
        style={{width:"100%"}} 
      />

      <h2>{cat.strCategory}</h2>
      <p>{cat.strCategoryDescription.substring(0,100)}.....</p>

      {/* View Food Button */}
      <Link to={`/categories/${cat.strCategory}`}>
        <button style={{marginTop:"10px"}}><b>View Food</b></button>
      </Link>
    </div>
            ))}
        </div>  
    </div>
  );
}
