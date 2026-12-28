import React, { useState } from "react";
import { Link, useNavigate, useParams} from "react-router-dom";
import productDetails from "../data/ProductDetails";
import { Products } from "./Product";
export default function ProductDetails()
{
 const{id}=useParams();
 const navigate=useNavigate();
 const[quantity ,setQuantity]=useState(1);
 const detailedProduct = productDetails.find(
    (item) => item.id === Number(id)
 );
 const listProduct = Products.find((item) => item.id === Number(id));
 const product = detailedProduct
   ? detailedProduct
   : listProduct
     ? {
         ...listProduct,
         description: `${listProduct.name} is available in ${listProduct.category}.`,
         originalPrice: listProduct.originalPrice
       }
     : null;

 if(!product)
 {
    return(
        <main className="product-not-found">

      <h1>Product Not Found</h1>
      <p> The product you are looking for does not exist. </p>

      <Link to="/products">
        Back to Products
      </Link>

    </main>
    );
 }

 return (
   <main className="product-details">
     <button type="button" onClick={() => navigate(-1)}>Back</button>
     <img src={product.image} alt={product.name} />
     <h1>{product.name}</h1>
     <p>{product.description}</p>
     <p>Price: Rs. {product.price}</p>
     <label>
       Quantity
       <input
         type="number"
         min="1"
         value={quantity}
         onChange={(event) => setQuantity(Number(event.target.value))}
       />
     </label>
   </main>
 );
}