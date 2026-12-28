import NavBar from "../components/NavBar";
import "./Product.css"
import samsung from '../assets/samsung.jpg';
import redmi from '../assets/redmi.jpg';
import pan from '../assets/pan.jpg';
import iphone from '../assets/iphone.jpg';
import oven from '../assets/oven.jpg';
import oneplus from '../assets/oneplus.jpg';
import { useState } from "react";
import { Link } from "react-router-dom";
import Footer from "../components/Footer"
import Header from "../components/Header"

export const Products=[
    {
        id: 1,
        name: "Samsung Galaxy",
        category: "Electronics",
        price: "10,499",
        originalPrice: "14,999",
        rating: 4.8,
        reviews: 2500,
        discount: "7%",
        isAvailable: true,
        image: samsung
    },
    {
        id: 2,
        name: "Redmi",
        category: "Electronics",
        price: "11,499",
        originalPrice: "14,999",
        rating: 4.2,
        reviews: 2500,
        discount: "13%",
        isAvailable: true,
        image: redmi
    },
    {
        id: 3,
        name: "Non-Stick Pan",
        category: "Home & Kitchen",
        price: "14,499",
        originalPrice: "14,999",
        rating: 4.7,
        reviews: 798,
        discount: "29%",
        isAvailable: true,
        image: pan
    },
    {
        id: 4,
        name: "iPhone",
        category: "Electronics",
        price: "9,499",
        originalPrice: "14,999",
        rating: 3.5,
        reviews: 250,
        discount: "45%",
        isAvailable: true,
        image: iphone
    },
    {
        id: 5,
        name: "Oven",
        category: "Home & Kitchen",
        price: "1,499",
        originalPrice: "14,999",
        rating: 4.8,
        reviews: 3000,
        discount: "12%",
        isAvailable: true,
        image: oven
    },
    {
        id: 6,
        name: "1 Plus",
        category: "Electronics",
        price: "10,499",
        originalPrice: "14,999",
        rating: 4.1,
        reviews: 4500,
        discount: "30%",
        isAvailable: true,
        image: oneplus
    }
]

export default function Product(){

    const[selectedCategories,setSelectedCategories]=useState([]);
    const[maxPrice,setMaxPrice]=useState(20000);
    const[selectedRating,setSelectedRating]=useState(0);
    const[availability,setAvailability]=useState("");
    const[sortOption,setSortOption]=useState("");

    const handleCategoryChange = (category) => {
        if(selectedCategories.includes(category)){
            setSelectedCategories(selectedCategories.filter((c)=>c!==category));
        }
        else{
            setSelectedCategories([...selectedCategories,category]);
        }
    };

    const handleRatingChange = (rating) => {
        if(selectedRating===rating){
            setSelectedRating(0);
        }
        else{
            setSelectedRating(rating);
        }
    
    }
    
    const handleAvailabilityChange = (value) => {
        if(availability===value){
            setAvailability("");
        }
        else{
            setAvailability(value);
        }
    }

    const clearFilter = () =>
    {
        setSelectedCategories([]);
        setMaxPrice(20000);
        setSelectedRating(0);
        setAvailability("");
    }    

    const filteredProducts=Products.filter((product) =>
    {
        const categoryMatch=selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const priceMatch=Number(product.price.replace(/,/g,"")) <= maxPrice;
        const ratingMatch=selectedRating === 0 || product.rating >= selectedRating;
        const availabilityMatch = availability === ""|| (availability === "in-stock" && product.isAvailable) ||
        (availability === "out-of-stock" && !product.isAvailable );
        return categoryMatch && priceMatch && ratingMatch && availabilityMatch;
    }
);

let sortedProducts=[...filteredProducts]

if(sortOption==="price-low")
{
    sortedProducts.sort((a,b)=>Number(String(a.price).replace(/,/g,""))-Number(String(b.price).replace(/,/g,"")));
}

if(sortOption==="price-high")
{
    sortedProducts.sort((a,b)=>Number(String(b.price).replace(/,/g,""))-Number(String(a.price).replace(/,/g,"")));
}

if(sortOption==="rating-high")
{
    sortedProducts.sort((a,b)=>b.rating-a.rating);
}

if(sortOption==="rating-low")
{
    sortedProducts.sort((a,b)=>a.rating-b.rating);
}

    return (
        <div className="product-page">
        <Header/>

        <section className="product-banner">
            <div className="product-banner-content">
                <h2>All Products</h2>
                <p>Explore our wide range of products</p>
            </div>
        </section>

        <main className="product-layout">
            <aside className="filter-sidebar">
                <div className="filter-title">
                    <h3>Filter</h3>
                    <button onClick={clearFilter}>Clear All</button>
                </div>

                <div className="filter-group">
                    <h4>Categories</h4>
                    <label><input type="checkbox" checked={selectedCategories.includes("Electronics")} onChange={() => handleCategoryChange("Electronics")}/>Electronics</label>
                    <label><input type="checkbox" checked={selectedCategories.includes("Clothing")} onChange={() => handleCategoryChange("Clothing")}/>Clothing</label>
                    <label><input type="checkbox" checked={selectedCategories.includes("Home & Kitchen")} onChange={() => handleCategoryChange("Home & Kitchen")}/>Home &amp; Kitchen</label>
                </div>

                <div className="filter-group">
                    <h4>Price Range</h4>
                    <label className="price-slider">
                        <input type="range" min="199" max="20000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))}/>
                    </label>
                    <div className="price-range">
                        <span>199</span>
                        <span>{maxPrice}</span>
                    </div>
                </div>

                <div className="filter-group">
                    <h4>Rating</h4>
                    <label><input type="checkbox" checked={selectedRating === 4} onChange={() => handleRatingChange(4)}/>4 stars &amp; above</label>
                    <label><input type="checkbox" checked={selectedRating === 3} onChange={() => handleRatingChange(3)}/>3 stars &amp; above</label>
                    <label><input type="checkbox" checked={selectedRating === 2} onChange={() => handleRatingChange(2)}/>2 stars &amp; above</label>
                    <label><input type="checkbox" checked={selectedRating === 1} onChange={() => handleRatingChange(1)}/>1 star &amp; above</label>
                </div>

                <div className="filter-group">
                    <h4>Availability</h4>
                    <label><input type="radio" name="availability" checked={availability === "in-stock"} onChange={() => handleAvailabilityChange("in-stock")}/>In Stock</label>
                    <label><input type="radio" name="availability" checked={availability === "out-of-stock"} onChange={() => handleAvailabilityChange("out-of-stock")}/>Out of Stock</label>
                </div>

                <div className="sort-product">
                    <label htmlFor="sort">SortBY</label>
                    <select id="sort"
                    value={sortOption}
                    onChange={(e)=> setSortOption(e.target.value)}>
                        <option value="">Default</option>
                        <option value="price-low">Price:Low</option>
                        <option value="price-high">Price:High</option>
                        <option value="rating-high">Rating:High</option>
                        <option value="rating-low">Rating:Low</option>

                    </select>
                </div>

            </aside>

            <section className="product-results" aria-label="Products">
                <div className="product-area">
                    <div className="product-header">
                        <h2>Display All Products</h2>
                    </div>

                    <div className="product-grid">
                        {sortedProducts.map((product)=>(
                            <div className="product-card" key={product.id}>
                                <Link
                                    className="product-image-link"
                                    to={`/products/${product.id}`}
                                    aria-label={`View details for ${product.name}`}
                                >
                                    <img src={product.image} alt={product.name}/>
                                </Link>

                                {product.discount && <span className="product-discount">{product.discount} OFF </span>}
                                <div className="product-details">
                                <h3>{product.name}</h3>
                                <p className="product-category">{product.category}</p>
                                <p className="product-price">{product.price}</p>
                                <p className="product-rating">Rating: {product.rating} ({product.reviews} reviews)</p>
                                <p className={`product-availability ${product.isAvailable ? 'in-stock' : 'out-of-stock'}`}>
                                    {product.isAvailable ? 'In Stock' : 'Out Of Stock'}
                                </p>
                                <p className="product-original-price">Original Price: {product.originalPrice}</p>

                                <button className="add-to-cart-button">Add to Cart</button>

                            </div>
                        </div>

                    ))}
                </div>
            </div>
            </section>
        </main>

        <Footer/>
        </div>

        
    );
}