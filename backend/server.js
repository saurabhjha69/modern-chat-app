import {createServer} from "http"
import WebSocket,{ WebSocketServer } from "ws"
import { randomUUID } from "crypto"
import { Interface } from "readline"

let PORT = 5400
let httpServer = createServer()
const wss = new WebSocketServer({server: httpServer})
let listOfConnectedSockets = []

let addSocketToConnectedList = (socketData) => {
    listOfConnectedSockets.push(socketData)
}

let disconnectSocket = (id) => {
    let index = listOfConnectedSockets.findIndex((s) => s.id === id)
    if(index >= 0 ) {
        listOfConnectedSockets[index].disconnectedAt = Date.now()
    }
}

wss.on('connection',(socket,req)=> {
    let socketData = {id: randomUUID(), connectedAt: Date.now(), disconnectedAt: ''}
    addSocketToConnectedList(socketData)
    console.log(`${socketData.id} got connected!`)

    socket.on('message',(message) => {
        console.log(`${socketData.id} Sent:\n`,message)
        wss.clients.forEach(client => {
            if(client !== socket && client.readyState === WebSocket.OPEN) {
                client.send(message)
            }
        })
    })

    socket.on('close',()=> {
        disconnectSocket(socketData.id)
        console.log(`${socketData.id} Got Disconnected!`)
    })
})


httpServer.listen(PORT,()=> {
    console.log(`Server Has Started Listening on ${PORT}`)
})
