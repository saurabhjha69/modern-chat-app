import {createServer} from "http"
import WebSocket,{ WebSocketServer } from "ws"
import { randomUUID } from "crypto"
import { Interface } from "readline"
import fs from "fs"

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

        let incomingBuffer = Buffer.from(message)
        let msgLength = incomingBuffer.readUInt32BE(0)
        let msgBuffer = incomingBuffer.subarray(4,4+msgLength)
        let msgString = msgBuffer.toString()
        let msgObject = JSON.parse(msgString)

        if(msgObject.file) {

            let fileBuffer = incomingBuffer.subarray(4+msgLength,incomingBuffer.length)
            let fileType = msgObject.file.type.split('/')[0]
            let fileExtension = msgObject.file.type.split('/')[1]
            fs.writeFile(`files/${fileType}s/${socketData.id}.${fileExtension}`,fileBuffer,err => {
                if (err) throw err
                console.error(err)
            })
        }



        console.log(`${socketData.id} Sent:\n`,msgObject)
        wss.clients.forEach(client => {
            if(client !== socket && client.readyState === WebSocket.OPEN) {
                client.send(incomingBuffer)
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
