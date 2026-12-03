// Dans cette page de Chat on veut : 

// Une zone d'échange des messages / Un fil de discussion
// Une zone pour poster les messages 
// Se concentrer sur le front pour le moment -> Ne pas hésiter à vous inspirer de services existant 

// Il faudra donc une icone dans la navbar (ou ailleurs, à trouver sur MUI)
// Il faudra mettre aussi à jour les routes 

// Pour le moment on veut juste controler l'input et afficher les messages 
// dans le fil de discussion
// Dans cette page de Chat on veut :
 
// Une zone d'échange des messages / Un fil de discussion
// Une zone pour poster les messages
// Se concentrer sur le front pour le moment -> Ne pas hésiter à vous inspirer de services existant
 
// Il faudra donc une icone dans la navbar (ou ailleurs, à trouver sur MUI)
// Il faudra mettre aussi à jour les routes
 
// Pour le moment on veut juste controler l'input et afficher les messages
// dans le fil de discussion
 
 
 
import { useState } from "react"
 
import Box from "@mui/material/Box"
import TextField from "@mui/material/TextField"
import IconButton from "@mui/material/IconButton"
import SendIcon from "@mui/icons-material/Send"
import Typography from "@mui/material/Typography"
import Avatar from "@mui/material/Avatar"
 
function Chat() {
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState([])
 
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
 
 