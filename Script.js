const output = document.getElementById('output');
const startButton = document.getElementById('startButton');
let finalTranscript = '';

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "en-US"
recognition.interinResults = true;


startButton.addEventListener('click',()=>{
    finalTranscript = '';
    output.textContent = '';
    recognition.start();
    startButton,textContent = 'Listening...';
})

startButton.addEventListener('result',(e)=>{ const transcript = Array.from(e.result).map(result=> result[0].transcript).join('');
    if (e.results[0].isFinal){
        finalTranscript += transcript;
        output.textContent = finalTranscript;}
})
recognition.addEventListener('end', ()=>{
    startButton.TextContent = 'startButton';
    recognition.start();
});


document.addEventListener('keydown',(e)=>{
    if (e.key =='Escape'){
        recognition.stop();
        startButton.textContent = 'startButton';
    }
})