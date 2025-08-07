
let DOMAIN = "localhost"
let PORT = 5400

const socket = new WebSocket(`ws://${DOMAIN}:${PORT}`)

let msgContainer = document.querySelector(".msg-box")

let renderSentMessage = async (message,isSent) => {
    if(!message.message) {
        return
    }
    let msgBlock = document.createElement("div")
    msgBlock.classList.add('message')
    isSent ? msgBlock.classList.add('sender') : msgBlock.classList.add('receiver')
    let date = new Date(message.timestamp)
    msgBlock.innerHTML = `<p>${message.message}</p><span>${`${date.getHours()}:${(date.getMinutes() / 10 < 1 ) ? `0${date.getMinutes()}` : date.getMinutes()} ${date.getHours() >= 12 ? 'PM' : 'AM'}`}</span>`
    msgContainer.appendChild(msgBlock)
}
socket.onopen = () => {
    console.log("This Socket Got Connected!")


    socket.onmessage = async (msg) => {
        console.log(msg)
        let arrayBuffer = await msg.data.arrayBuffer()
        console.log("Array Buffer",arrayBuffer)
        let uint = new Uint8Array(arrayBuffer)
        let view = new DataView(arrayBuffer)
        let msgLength = view.getUint32(0)
        let msgBuffer = uint.subarray(4,4+msgLength)
        let decodedStr = new TextDecoder().decode(msgBuffer)
        let msgObject = JSON.parse(decodedStr)
        if(msgObject.file) {

            let reader = new FileReader()
            let fileBuffer = uint.subarray(4+msgLength,uint.length)
            reader.onload = (e) => {
                const fileContent = e.target.result; // The content of the file
                console.log(fileContent);
                // You can now process or display fileContent
            };
            reader.readAsArrayBuffer(fileBuffer)
        }
        console.log(decodedStr)
        renderSentMessage(msgObject,false)
    }
}





window.addEventListener("beforeunload",() => {
        socket.close = () => {
            console.log("This Socket Got Disconnected!")
        }
})


let sendMessage = async (event) => {
    event.preventDefault()
    let message = document.querySelector('.chat-message')
    let file = document.querySelector('#file')

    if(!message.value.trim() && file.files[0].length == 0) {
        return
    }
    let msgObject = {
        "message": message.value.trim(),
        "file": file.files[0] ? {
            "type" : file.files[0]?.type,
            "name": file.files[0]?.name,
            "size": file.files[0]?.size
        } : null,
        "timestamp": Date.now()
    }

    console.log(msgObject)

    let msgBuffer = new TextEncoder().encode(JSON.stringify(msgObject))

    let fileArrayBuffer = await file.files[0]?.arrayBuffer()
    let fileBuffer = new Uint8Array(fileArrayBuffer)

    let combinedBuffer = new Uint8Array(4 + msgBuffer.length + fileBuffer.length)
    let view = new DataView(combinedBuffer.buffer)

    view.setUint32(0,msgBuffer.length)

    combinedBuffer.set(msgBuffer,4)
    combinedBuffer.set(fileBuffer,4 + msgBuffer.length)
    renderSentMessage(msgObject,true)
    message.value =""
    socket.send(combinedBuffer)
}
