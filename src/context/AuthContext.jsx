import { useState, useEffect, useContext, createContext } from "react"
import { useJwt } from "react-jwt";


const AuthContext = createContext()

export function AuthProvider({ children }) {
    // On va réunir l'ensemble des states et fonctions liées à l'authorisation
    const [formData, setFormData] = useState({
        username: "", 
        email: "", 
        password: "", 
        confirm: "", 
    })
    const [view, setView] = useState("login")
    const [inputTypes, setInputTypes] = useState(["username", "email", "password", "confirm"])
    const [error, setError] = useState("")
    // Rajouter le state qui contiendra le token (token) et un state lié au User
    const [token, setToken] = useState(() => localStorage.getItem('token'))
    const [user, setUser] = useState(null)

    // const { decodedToken } = useJwt(token)

    // TODO : Décrypter le token avec JWT Decode, une dépendance à ajouter avec npm afin d'ajouter les infos de base de user au state
    useEffect(() => {
        if (token) {
            try {
                setUser(useJwt(token))
            } catch(err) {
                // Il faudrait idéalement logout la personne
                console.log(err)
            }
        }
    }, [token]) 

    // A terme améliorer le système de token, ici on ne vérifie pas le contenu mais seulement qu'il y a bien un 
    // élément en LS qui s'appelle token mais c'est tout ce qu'on vérifie... Idéalement il faudrait vérifier que c'est bien un JWT 
    // et qu'il correspond bien à notre user 
    const isAuthenticated = !!token

    async function refreshAccessToken() {
        console.log("in function")
        // Logique de rafraichissement du JWT access
        let response = await fetch("http://localhost:3000/user/refresh",{ 
            method: "POST", 
            credentials: "include"
        })

        response = await response.json()
        
        console.log(response)
        setToken(response.accessToken)
    }

    // Fonction de logout réutilisable
    function logout() {
        setToken(null)
        localStorage.removeItem('token')
        redirect("/")
    }

    let AuthContextValues = {
        formData, setFormData,
        view, setView, 
        inputTypes, setInputTypes,
        error, setError, 
        token, setToken, 
        user, setUser, 
        isAuthenticated,
        logout, refreshAccessToken
    }

    return <AuthContext.Provider value={AuthContextValues}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)