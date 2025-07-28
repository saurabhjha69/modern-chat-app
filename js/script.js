
const chatMessages = [
    {
      id: 1,
      message: "Hey, what's up?",
      sent: true,
      timestamp: "2024-02-20T09:15:00Z"
    },
    {
      id: 2,
      message: "Not much, just chilling. How about you? Working on anything interesting?",
      sent: false,
      timestamp: "2024-02-20T09:18:23Z"
    },
    {
      id: 3,
      message: "Did you finish the assignment? I was stuck on the last part for hours.",
      sent: true,
      timestamp: "2024-02-20T09:20:45Z"
    },
    {
      id: 4,
      message: "Yeah, finally! Took forever. The recursion part was tricky, but I figured it out after debugging for a while.",
      sent: false,
      timestamp: "2024-02-20T09:22:10Z"
    },
    {
      id: 5,
      message: "Want to grab coffee later? I need a break from staring at my screen.",
      sent: true,
      timestamp: "2024-02-20T09:25:30Z"
    },
    {
      id: 6,
      message: "Sure, what time? I have a meeting at 3 but should be free after.",
      sent: false,
      timestamp: "2024-02-20T09:26:50Z"
    },
    {
      id: 7,
      message: "Maybe around 4 PM? There's a new place near campus that has great reviews.",
      sent: true,
      timestamp: "2024-02-20T09:28:15Z"
    },
    {
      id: 8,
      message: "Sounds good, see you then! I'll bring my laptop in case we want to work a bit.",
      sent: false,
      timestamp: "2024-02-20T09:30:00Z"
    },
    {
      id: 9,
      message: "By the way, did you see the news about the new AI model? It's insane what it can do now.",
      sent: true,
      timestamp: "2024-02-20T09:32:45Z"
    },
    {
      id: 10,
      message: "Nope, what happened? I've been offline most of the morning.",
      sent: false,
      timestamp: "2024-02-20T09:34:20Z"
    },
    {
      id: 11,
      message: "I'll send you the link. It can generate realistic 3D models from text prompts now. Wild stuff!",
      sent: true,
      timestamp: "2024-02-20T09:35:10Z"
    },
    {
      id: 12,
      message: "Thanks! I'll check it out. The pace of AI progress is getting scary fast.",
      sent: false,
      timestamp: "2024-02-20T09:36:40Z"
    },
    {
      id: 13,
      message: "Are we still on for tomorrow's study session? I was thinking we could go over the algorithms material.",
      sent: true,
      timestamp: "2024-02-20T09:40:00Z"
    },
    {
      id: 14,
      message: "Of course! I really need to review the graph traversal stuff before the quiz.",
      sent: false,
      timestamp: "2024-02-20T09:42:15Z"
    },
    {
      id: 15,
      message: "I might be a little late though. My dentist appointment got rescheduled to tomorrow morning.",
      sent: true,
      timestamp: "2024-02-20T09:45:30Z"
    },
    {
      id: 16,
      message: "No problem, take your time. We can just meet in the library whenever you're done.",
      sent: false,
      timestamp: "2024-02-20T09:47:00Z"
    },
    {
      id: 17,
      message: "Can you review my code? I implemented the new feature but want a second opinion before merging.",
      sent: true,
      timestamp: "2024-02-20T10:00:00Z"
    },
    {
      id: 18,
      message: "Sure, send it over. I'll take a look after lunch. Anything specific you want me to check?",
      sent: false,
      timestamp: "2024-02-20T10:05:20Z"
    },
    {
      id: 19,
      message: "Just did. Mostly the error handling part - I'm not sure if I covered all edge cases.",
      sent: true,
      timestamp: "2024-02-20T10:10:45Z"
    },
    {
      id: 20,
      message: "Looks good to me! I ran it through some tests and didn't find any issues. Nice work on the clean implementation.",
      sent: false,
      timestamp: "2024-02-20T10:30:15Z"
    },
    {
      id: 21,
      message: "Appreciate it. I spent way too much time refactoring to make it readable.",
      sent: true,
      timestamp: "2024-02-20T10:32:00Z"
    },
    {
      id: 22,
      message: "What are you up to tonight? A few of us are thinking about catching that new sci-fi movie if you're interested.",
      sent: false,
      timestamp: "2024-02-20T11:00:00Z"
    },
    {
      id: 23,
      message: "Probably just watching Netflix. Which movie is it? I might be down if it's not too late.",
      sent: true,
      timestamp: "2024-02-20T11:05:30Z"
    },
    {
      id: 24,
      message: "It's that new space exploration one with the AI crew member. Starts at 7:30 PM. We could grab dinner first too.",
      sent: false,
      timestamp: "2024-02-20T11:08:15Z"
    },
    {
      id: 25,
      message: "Nice, any recommendations for after? I'm in the mood for Italian if that works.",
      sent: true,
      timestamp: "2024-02-20T11:10:00Z"
    },
    {
      id: 26,
      message: "There's that great place near the theater with the amazing pasta. I'll make reservations for 6 if you're sure.",
      sent: false,
      timestamp: "2024-02-20T11:12:45Z"
    },
    {
      id: 27,
      message: "How's the new laptop? You got the M2 Pro model, right?",
      sent: true,
      timestamp: "2024-02-20T12:00:00Z"
    },
    {
      id: 28,
      message: "Super fast! Love it. The battery life is insane - I got through a full workday without charging. Best upgrade in years.",
      sent: false,
      timestamp: "2024-02-20T12:05:20Z"
    },
    {
      id: 29,
      message: "Good to hear! I'm thinking of upgrading too. My current one struggles with multiple Docker containers running.",
      sent: true,
      timestamp: "2024-02-20T12:10:15Z"
    },
    {
      id: 30,
      message: "Want to game later? The new season just dropped and there's double XP this weekend.",
      sent: false,
      timestamp: "2024-02-20T13:00:00Z"
    },
    {
      id: 31,
      message: "Absolutely, let's do it. I need to grind some ranks anyway. What time works for you?",
      sent: true,
      timestamp: "2024-02-20T13:05:30Z"
    },
    {
      id: 32,
      message: "Same time as usual? Around 8 PM after dinner? I can probably play for a couple hours.",
      sent: false,
      timestamp: "2024-02-20T13:08:00Z"
    },
    {
      id: 33,
      message: "Yup. I'll be online. Maybe we can finally get out of Platinum this season.",
      sent: true,
      timestamp: "2024-02-20T13:10:45Z"
    },
    {
      id: 34,
      message: "What's your favorite IDE? I'm trying to switch from my old setup but can't decide.",
      sent: false,
      timestamp: "2024-02-20T14:00:00Z"
    },
    {
      id: 35,
      message: "VS Code all the way. The extensions ecosystem is unbeatable, and it's surprisingly lightweight for what it does.",
      sent: true,
      timestamp: "2024-02-20T14:05:15Z"
    },
    {
      id: 36,
      message: "Same here! I just discovered this amazing theme that's easy on the eyes for long coding sessions. Want me to send you the link?",
      sent: false,
      timestamp: "2024-02-20T14:08:30Z"
    },
    {
      id: 37,
      message: "You free this weekend? I was thinking we could finally take that hiking trip we talked about.",
      sent: true,
      timestamp: "2024-02-20T15:00:00Z"
    },
    {
      id: 38,
      message: "Might be. Why? What's the plan? I need to check my schedule but I've been wanting to get outdoors.",
      sent: false,
      timestamp: "2024-02-20T15:03:45Z"
    },
    {
      id: 39,
      message: "Planning a short trip to the national park. We could leave early Saturday, camp overnight, and come back Sunday afternoon. Weather looks perfect.",
      sent: true,
      timestamp: "2024-02-20T15:10:00Z"
    },
    {
      id: 40,
      message: "Sounds fun. Count me in! I'll bring my camera gear - the sunset photos should be amazing there this time of year.",
      sent: false,
      timestamp: "2024-02-20T15:15:20Z"
    },
    {
      id: 41,
      message: "Awesome. I'll handle the camping permits and food. You good with driving? Your SUV has more space for gear.",
      sent: true,
      timestamp: "2024-02-20T15:20:00Z"
    },
    {
      id: 42,
      message: "Got that PDF you needed. It's the complete research paper with all the datasets and methodology explained in detail.",
      sent: false,
      timestamp: "2024-02-20T16:00:00Z"
    },
    {
      id: 43,
      message: "You're a lifesaver! This is exactly what I needed for my literature review. How did you even find this? It wasn't showing up in my searches.",
      sent: true,
      timestamp: "2024-02-20T16:05:30Z"
    },
    {
      id: 44,
      message: "Anytime 😄 I remembered seeing it cited in another paper and tracked it down through the references. Academic detective work!",
      sent: false,
      timestamp: "2024-02-20T16:08:15Z"
    },
    {
      id: 45,
      message: "Lunch? I'm starving and the cafeteria actually has decent food today for once.",
      sent: true,
      timestamp: "2024-02-20T12:00:00Z"
    },
    {
      id: 46,
      message: "Hungry already? We just had breakfast like 3 hours ago. But sure, I could eat. Meet you there in 10?",
      sent: false,
      timestamp: "2024-02-20T12:02:30Z"
    },
    {
      id: 47,
      message: "It's noon 😅 And I skipped breakfast to finish that bug fix. I'll grab us a table near the windows.",
      sent: true,
      timestamp: "2024-02-20T12:05:00Z"
    },
    {
      id: 48,
      message: "Haha let's go. I'm bringing my laptop though - need to show you that weird error I'm getting with the API calls.",
      sent: false,
      timestamp: "2024-02-20T12:08:45Z"
    },
    {
      id: 49,
      message: "Call me when you're free. I need your opinion on which framework to use for the new project - there are some tradeoffs I'm not sure about.",
      sent: true,
      timestamp: "2024-02-20T17:00:00Z"
    },
    {
      id: 50,
      message: "Will do! Just finishing up some tests. Should be free in about 30 minutes if that works?",
      sent: false,
      timestamp: "2024-02-20T17:03:20Z"
    },
    {
      id: 51,
      message: "Okay, ttyl! Good luck with those tests - hope they pass on the first run for once.",
      sent: true,
      timestamp: "2024-02-20T17:05:00Z"
    }
  ];;
  console.log(chatMessages)
  
  let limit = 10;
  let msgContainer = document.querySelector(".msg-box")
  let semaphore = false
  let currentIndex = 51
  let firstTime = true
  let scrollHeight = 0
  
  function renderLoader() {
    console.log("added loading ....")
    let loader = document.createElement("div")
    loader.classList.add("spinner")
    // loader.innerHTML = `<div></div><div></div><div></div>`
    msgContainer.prepend(loader)
  }
  
  function removeLoader() {
    console.log("removed loading ....")
    msgContainer.removeChild(document.querySelector('.spinner'))
  }
  
  function renderAllMessagesLoadedMsg() {
    let allLoadedMsg = document.createElement("p")
    allLoadedMsg.classList.add('allmsgsloaded')
    allLoadedMsg.innerHTML = "Messages and Calls are end to end secure"
    msgContainer.prepend(allLoadedMsg)
    msgContainer.onscroll = null
    
  }
  
  
  
  
  function renderMessages(index) {
    semaphore = true
    renderLoader()
    setTimeout(function() {
      if(currentIndex == 0) {
        renderAllMessagesLoadedMsg()
        removeLoader()
        return
      } else if(currentIndex < 10 ) {
          limit = currentIndex
      }
    let msgsToRender = chatMessages.slice(currentIndex-limit,currentIndex)
    msgsToRender.sort((a,b) => b.id - a.id)
    console.log("Msgs to Render!",msgsToRender)
    console.log("currentIndex",currentIndex)
    currentIndex = currentIndex - limit
    
    msgsToRender.forEach((msg) => {
      let msgBlock = document.createElement("div")
      msgBlock.classList.add('message')
      msg.sent ? msgBlock.classList.add('sender') : msgBlock.classList.add('receiver')
      let date = new Date(msg.timestamp)
      msgBlock.innerHTML = `<p>${msg.message}</p><span>${`${date.getHours()}:${(date.getMinutes() / 10 < 1 ) ? `0${date.getMinutes()}` : date.getMinutes()} ${date.getHours() >= 12 ? 'PM' : 'AM'}`}</span>`
      msgContainer.prepend(msgBlock)
    })
    removeLoader()
    if(firstTime) {
      msgContainer.scrollTop = msgContainer.scrollHeight - msgContainer.offsetHeight
      scrollHeight = msgContainer.scrollHeight
      firstTime = false
    }
    else {
      msgContainer.scrollTop = msgContainer.scrollHeight - scrollHeight - 40
      scrollHeight = msgContainer.scrollHeight
    }
    
    semaphore = false
    }, 2000);
    
    
    
    
  }
  
  
  
  renderMessages(currentIndex)
  
  
  function handleScroll(event) {
    // console.log("Client Height",event.target.clientHeight)
    // console.log("offset Height",event.target.offsetHeight)
    // console.log("scroll Height",event.target.scrollHeight)
    // console.log("scroll Top",event.target.scrollTop)
    // if(event.target.offsetHeight + event.target.scrollTop >= event.target.scrollHeight && !semaphore){
    //   renderMessages(currentIndex)
      
    // }
    
    if(event.target.scrollTop == 0 && !semaphore){
      renderMessages(currentIndex)
    }
    
    
  }
  
  