
import { useState } from "react"
import { useAuth } from "../context/AuthContext"
 
import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import IconButton from "@mui/material/IconButton"
import SendIcon from "@mui/icons-material/Send"
import Typography from "@mui/material/Typography"
import Avatar from "@mui/material/Avatar"

// TODO :

// Importer io depuis sockets.io-client 
// Se connecter avec io -> const socket = io(url)

// Avec un useEffect récupérer une fois au chargement initial l'ensemble des messages de la conversation (socket.on)

// Compléter la fonction sendMessage -> qu'on vienne utiliser socket.emit pour partager le message aux autres users 
 
function Chat() {
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState([])
 
    let { user } = useAuth()

    useEffect(() => {
        // Ecouter les messages reçus lors de l'arrivée sur la page 

    }, []) 

    // Envoyer un message
    function sendMessage(e) {
        e.preventDefault()
 
        if (message.trim() === "") return
 
        const newMessage = {
            content: message.trim(),
            date: new Date(),
            avatar: "/src/uploads/avatar-cameron.webp"
        }
 
        setMessages(prev => [...prev, newMessage])
        setMessage("")
    }
 
    return (
        <Box
            sx={{
                width: "60vw",
                height: "70vh",
                padding: "2rem",
                border: "1px solid lightgrey",
                margin: "auto",
                display: "flex",
                flexDirection: "column",
                borderRadius: "20px"
            }}
        >
            {/* Titre de la discussion */}
            <Typography variant="h5">
                Chatroom
            </Typography>
 
            {/* Fil de discussion */}
            <Box
                sx={{
                    flex: 1,
                    overflowY: "auto",
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    padding: 2
                }}
            >
                {messages.map((msg, index) => (
                    <Box
                        key={index}
                        sx={{
                            display: "flex",
                            alignSelf: "flex-end",
                            alignItems: "flex-start",
                            gap: 1,
                            maxWidth: "70%"
                        }}
                    >
                        {/* Message et date */}
                        <Box sx={{ minWidth: 0 }}>
                            <Box
                                sx={{
                                    backgroundColor: "primary.main",
                                    color: "white",
                                    padding: "10px 15px",
                                    borderRadius: "15px",
                                    overflowWrap: "anywhere"
                                }}
                            >
                                {msg.content}
                            </Box>
 
                            {/* Date et heure du message */}
                            <Typography
                                variant="caption"
                                sx={{
                                    display: "block",
                                    textAlign: "right",
                                    color: "text.secondary",
                                    marginTop: "4px"
                                }}
                            >
                                {msg.date.toLocaleDateString("fr-FR")}
                                {" à "}
                                {msg.date.toLocaleTimeString("fr-FR", {
                                    hour: "2-digit",
                                    minute: "2-digit"
                                })}
                            </Typography>
                        </Box>
 
                        {/* Photo de profil */}
                        <Avatar
                            src={msg.avatar}
                            sx={{
                                width: 40,
                                height: 40
                            }}
                        />
                    </Box>
                ))}
            </Box>
 
            {/* Zone de saisie des messages */}
            <Box
                component="form"
                onSubmit={sendMessage}
                sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1
                }}
            >
                <TextField
                    fullWidth
                    name="chat"
                    type="text"
                    placeholder="Écrire un message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    autoComplete="off"
                />
 
                <IconButton
                    type="submit"
                    color="primary"
                    disabled={!message.trim()}
                    aria-label="Envoyer le message"
                >
                    <SendIcon />
                </IconButton>
            </Box>
        </Box>
    )
}
 
export default Chat
 
 