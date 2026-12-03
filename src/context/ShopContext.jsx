import { useState, createContext } from "react"

// On commence par créer le contexte sans ajouter de valeur initiale
export const ShopContext = createContext()

// TODO : 
// Améliorer la structure du système de ratings -> On veut recup les produits depuis la base et aussi leur notes associées 
// Egalement la suppression du cart à gérer

// Le fournisseur / Provider dyuy contexte (doit prendre en sandwich le composant cible)
export const ShopContextProvider = ({ children }) => {
    // Ici on va regrouper l'ensemble de states liés au Shop
    const [products, setProducts] = useState([]) 
    const [cart, setCart] = useState(window.localStorage.getItem("cart") ? JSON.parse(window.localStorage.getItem("cart")) : [])
    const [product, setProduct] = useState("")
    const [ratings, setRatings] = useState({})

    // On vient modifier l'objet ratings en ajoutant l'id et la note au state ratings 
    function setProductRating(productId, note) {
        setRatings((prev) => ({
            ...prev,
            [productId]: note
        }))
    }
    
    function addToCart(product) {
        // On vient vérifier si le produit est déjà ou pas dans notre cart 
        if (cart.find((item) => item.id == product.id)) {

            // On crée une variable qui va contenir l'item modifié au niveau de sa quantité
            let newCart = cart.map((item) => {
                return (item.id == product.id) ? { ... item, qty: item.qty + 1 } : item
            })
            setCart(newCart)

        } else {
            // Sinon on ajoute simplement le produit dans le cart 
            let newObj = { ... product, qty: 1 }
            let newCart = [ ...cart, newObj]
            setCart(newCart)
        }
    }

    // // On vient vérifier la qty, -1 ou on supprime le produit selon
    function deleteFromCart(product) {
        let newCart = cart.filter((item) => item.id == product.id )
        setCart(newCart)
    }

    const ShopContextValues = {
        products, 
        setProducts,
        cart, setCart, addToCart, deleteFromCart,
        product, setProduct, ratings, setProductRating
    }

    return <ShopContext.Provider value={ShopContextValues}>{children}</ShopContext.Provider>
} 