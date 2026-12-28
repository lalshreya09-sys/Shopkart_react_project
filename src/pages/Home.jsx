import NavBar from "../components/NavBar";
import { Link } from "react-router-dom";
import "./Home.css";
import pc from "../assets/pc.avif";
import fashion from "../assets/fashion.avif";
import kitchen from "../assets/kitchen.avif";
import books from "../assets/books.avif";
import Footer from "../components/Footer"
import Header from "../components/Header"



const categories = [
    {name:'Electronics', count:'1,200+ Products', className:'electronics', image: pc},
    {name:'Fashion', count:'800+ Products', className:'fashion', image: fashion},
    {name:'Home & Kitchen', count:'1,500+ Products', className:'home-kitchen', image: kitchen},
]


const Products = [
    {id: 1, name: 'Product 1', categories: 'Electronics', price: 10, rating: 4.5, reviews: 1200, image: pc},
    {id: 2, name: 'Product 2', categories: 'Fashion', price: 20, rating: 4.0, reviews: 800, image: fashion},
    {id: 3, name: 'Product 3', categories: 'Home & Kitchen', price: 30, rating: 4.8, reviews: 1500, image: kitchen},
    {id: 4, name: 'Product 4', categories: 'Books', price: 15, rating: 4.2, reviews: 600, image: books},
    {id: 5, name: 'Product 5', categories: 'Sports & Outdoors', price: 25, rating: 4.6, reviews: 900, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80'},
    {id: 6, name: 'Product 6', categories: 'Beauty & Personal Care', price: 12, rating: 4.1, reviews: 700, image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80'},
]

export default function Home(){
    return (
        <div className="home-page">
        <Header />
        <main>
            <section className="home-section" id="trending">
                <div className="home-content">
                    <p className="hero-eyebrow">New season collection</p>

                        <h1>
                            Find Your
                            <br />
                            <span>Favorite Things.</span>
                        </h1>

                    <p className="hero-description">
                        Discover carefully curated styles, everyday essentials and exciting deals.
                        Shop the latest products at prices you will love.
                    </p>

                    <div className="hero-buttons">
                        <Link className="shop-btn" to="/Product">Shop Collection <span aria-hidden="true">&rarr;</span></Link>
                        <a className="deal-btn" href="#trending">Explore Deals <span aria-hidden="true">&darr;</span></a>
                    </div>

                    <div className="hero-benefits">
                        <div className="benefit-item">
                            <p>100% Secure Payments</p>
                        </div>

                        <div className="benefit-item">
                            <p>Fast & Free Delivery</p>
                        </div>

                        <div className="benefit-item">
                            <p>Easy 30-Day Returns</p>
                        </div>
                    </div>
                    
                </div>

                <div className="hero-visual" aria-label="Featured shopping collection">
                    <div className="hero-sale">
                        <span>Special offer</span>
                        <strong>Up to 40% off</strong>
                    </div>
                    <div className="hero-image hero-image-main">
                        <img src={fashion} alt="Featured fashion collection" />
                    </div>
                    <div className="hero-image hero-image-small">
                        <img src={pc} alt="Featured electronics" />
                    </div>
                    <div className="hero-rating">
                        <strong>4.9</strong>
                        <span>&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                        <small>Loved by 10k+ shoppers</small>
                    </div>
                </div>
            </section>

            {/* start category*/}


            <section className="category-section">
                <div className="section-heading">
                    
                        <p className="section-kicker">Browse Collection</p>
                        <h2>Shop By Category</h2>
                        <Link className="section-link" to="/Product">
                            View All Products
                        </Link>
                    
                        <div className="category-list">
                            {categories.map((category, index) => (
                            <Link className={`category-card ${category.className}`} to={`/Products?category=${category.name}`}
                            key={index}>
                                <div className="category-image">
                                    <img src={category.image} alt={`${category.name} category`} />
                                </div>
                                <div className="category-detail">
                                    <h3>{category.name}</h3>
                                    <p>{category.count}</p>
                                </div>
                            </Link>
                        ))}
                    
                        </div>
                </div>
            </section>

            <section className="product-section" id="trending">
                <div className="section-heading">
                    <p className="section-kicker">Trending Products</p>
                    <h2>Trending Now</h2>
                    <Link className="section-link" to="/Product">View All Products</Link>
                    <div>
                        <div className="product-grid">
                            {Products.map((product) => (
                                <article className="product-card" key={product.id}>
                                    <div className="product-image">
                                        <img src={product.image} alt={product.name} />
                                        <span className="product-badge">Trending</span>
                                        <button className="wishlist-product" type="button" aria-label={`Save ${product.name}`}></button>
                                    </div>
                                    <div className="product-detail">
                                        <div className="product-meta">
                                            <span className="product-category">{product.categories}</span>
                                            <span className="product-rating" aria-label={`${product.rating} out of 5 stars`}>
                                                <span aria-hidden="true">&#9733;</span> {product.rating}
                                                <small>({product.reviews})</small>
                                            </span>
                                            <h3 className="product-name">{product.name}</h3>
                                            <div className="product-footer">
                                                <strong className="product-price">&#8377;{product.price.toLocaleString('en-IN')}</strong>
                                                <button className="cart-button" type="button" aria-label={`Add ${product.name} to cart`}>+</button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>



        </main>

            <Footer/>

        </div>

        

    );
}

        

