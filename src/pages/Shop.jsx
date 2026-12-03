import { useState, useEffect, useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

import "./Shop.css"

// TODO :

// A l'aide d'une requete API en POST -> vers /user/refresh 
// Préciser pour credentials : include (pour etre sur d'envoyer le cookie si configuré en httpOnly)

function Shop() {
    const { products, setProducts, cart, addToCart } = useContext(ShopContext)
    const { user } = useAuth()

    console.log(user)

    let navigate = useNavigate()

    // On vient fetch les produits depuis la Fake Store API lors du render initial
    useEffect(() => {
        fetch('http://localhost:3000/product/all')
        .then(response => response.json())
        .then(data => {
            console.log(data)
            setProducts(data)
        })
        .catch(err => console.log(err))
    }, [])

    // On vient enregistrer le cart en LS dès que le state cart change de valeur
    useEffect(() => {
        window.localStorage.setItem("cart", JSON.stringify(cart))
    }, [cart]) 


    return ( 
        <>
            <section className="products-grid">
                {products && products.map((product, index) => (
                    <div onClick={() => navigate("/product/" + product.id_product)} key={product.id_product} className="product-card">
                        <img src={product.image} alt={product.title} />
                        <h2>{product.title}</h2>
                        <h3>{product.price} £</h3>
                        <button onClick={() => addToCart(product)}>Ajouter au panier</button>
                    </div> )) }

            </section>
        </>
    );
}

export default Shop;