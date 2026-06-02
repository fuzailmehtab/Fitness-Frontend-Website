let select = document.querySelector(".select-heading");
let options = document.querySelector(".options");
let option = document.querySelectorAll(".option");

let selectText = document.querySelector(".select-heading span");

select.addEventListener("click", function () {
  options.classList.toggle("active-options");
}); 

option.forEach((item) => {
  item.addEventListener("click", function () {
    selectText.innerHTML = item.innerHTML;
  });
});
// chat box
let prompt = document.querySelector(".prompt");
let chatbtn = document.querySelector(".input-area button");
let chatContainer = document.querySelector(".chat-container");
let userMessage = "";
let h1 =document.querySelector('.h1')

let chatImg=document.querySelector('#chatbotimg')
let chatbox=document.querySelector('.chat-box')
chatImg.addEventListener('click',function(){
chatbox.classList.toggle('active-chat-box')

if (chatbox.classList.contains('active-chat-box')){
  chatImg.src='cross.svg'
}
else{
  chatImg.src='chatbot.svg'
}
})

  let Api_key='https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyAdmuTFzGZDvSZt1FGPr5S2hy05LWZG_Ug'
  async function generateApiResponse(aiChatBox) {
  const textElement = aiChatBox.querySelector(".text");
  try{
    const response=await fetch(Api_key,{
      method:'POST',
      headers:{"Content-Type": "application/json"},
       body: JSON.stringify({
          contents: [{
            role:"user",
             parts: [{ text: userMessage }] }],
        }),
    })
    const data=await response.json()
    const apiResponse=data?.candidates[0].content.parts[0].text.trim()
    textElement.innerText=apiResponse;
  }
  catch(err){
    console.log(err)
  }
  finally{
    aiChatBox.querySelector('.loading').style.display='none'
  }
}
function createChatBox(html, className) {
  // html me niche se html or classname me user-chat-bot ajaega
  const div = document.createElement("div");
  div.classList.add(className);
  div.innerHTML = html;
  return div;
  //
}

function showLoading() {
  const html = `<p class='text'></p> <img class='loading' src='load.gif' width="40px">`;
  let aiChatBox = createChatBox(html, "ai-chat-bot");
  chatContainer.appendChild(aiChatBox);
  generateApiResponse(aiChatBox);
}

chatbtn.addEventListener("click", () => {
  h1.style.display='none'
  userMessage = prompt.value;
  const html = `<p class='text'></p>`;
  let userChatBox = createChatBox(html, "user-chat-bot");
  // createChatBox function me html or apni class pass krdi,ye dynamically chat boxes ko banayga
  userChatBox.querySelector(".text").innerText = userMessage;
  // paragraph me vo message ajaega jo user input krega
  chatContainer.appendChild(userChatBox);
  prompt.value = "";
  setTimeout(showLoading, 500);
});

// virtual assistant

let ai=document.querySelector('.virtual-assistant img')
let speakpage=document.querySelector('.speak-page')
let content=document.querySelector('.speak-page h1')


function speak(text){
  // ek object banaya
  let text_speak=new SpeechSynthesisUtterance(text)
  text_speak.rate=1
  text_speak.pitch=1
  text_speak.volume=1
  text_speak.lang="en-GB"
  // speak ek function h speechSynthesis me
  window.speechSynthesis.speak(text_speak)
}
let speechRecognition=window.speechRecognition || window.webkitSpeechRecognition
let recognition= new speechRecognition()
recognition.onresult=(event)=>{
  speakpage.style.display="none"
  let currentIndex=event.resultIndex
  let transcript=event.results[currentIndex][0].transcript
  content.innerText=transcript 
  takeCommand(transcript.toLowerCase())
}

function wishMe(){
  let day=new Date()
  let hours=day.getHours()
  if(hours>=0 && hours<12){
    speak("good morning sir")
  }
  else if(hours>=12 && hours<16){
    speak("good afternoon sir")
  }
  else{
    speak("good evening sir")
  }
}
window.addEventListener("load",function(){
  wishMe()
})
function takeCommand(message){
  if(message.includes('open') && message.includes('chat')){
    speak("okay sir")
    chatbox.classList.add('active-chat-box')
  }
  else if(message.includes('close') && message.includes('chat')){
    speak("okay sir")
    chatbox.classList.remove('active-chat-box')
  }
  else if(message.includes("back")){
    speak("okay sir")
    window.open("back.html","_self")
  }
  else if(message.includes("chest")){
    speak("okay sir")
    window.open("chest.html","_self")
  }
  else if(message.includes("shoulder")){
    speak("okay sir")
    window.open("shoulder.html","_self")
  }
  else if(message.includes("leg")){
    speak("okay sir")
    window.open("legs.html","_self")
  }
  else if(message.includes("bicep")){
    speak("okay sir")
    window.open("bicep-tricep.html","_self")
  }
  else if(message.includes("all workout")){
    speak("okay sir")
    window.open("workout.html","_self")
  }
  else if(message.includes("home")){
    speak("okay sir")
    window.open("index.html","_self")
  }
  else if(message.includes("hello")){
    speak("yes sir how can I help you")
  }
  else if(message.includes("lucy")){
    speak("yes sir how can I help you")
  }
  else if(message.includes("hii")){
    speak("yes sir how can I help you")
  }
  else if(message.includes("who are you")){
    speak("I am vurtual assistant , created by Mr Fuzail")
  }
  else if(message.includes("open google")){
    speak("opening google")
    window.open("https://www.google.com/", "_blank")
  }
  else if(message.includes("open youtube")){
    speak("opening youtube")
    window.open("https://www.youtube.com/", "_blank")
  }
  else if(message.includes("time")){
    let time=new Date().toLocaleTimeString(undefined,{hour:"numeric",minute:"numeric"})
    speak(time)
    }
  else if(message.includes("date")){
    let day=new Date().toLocaleString(undefined,{day:"numeric",month:"short"})
    speak(day)
    }
  }
                                        
ai.addEventListener('click',function(){
  recognition.start()
  speakpage.style.display="flex"

})
