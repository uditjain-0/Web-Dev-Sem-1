const buttons = document.getElementsByTagName('button');
const audios = [
    'sounds/dogbark.mp3',
    'sounds/applause.mp3',
    'sounds/Pop.mp3',
    'sounds/laugh.mp3',
    'sounds/horse.mp3',
    'sounds/alarm.mp3'
];

let currentAudio = null;
for(let i=0; i<buttons.length; i++){
    buttons[i].addEventListener('click', function(e){
        const clickedButton = Array.from(buttons).indexOf(e.target);
        
        const audio = new Audio(audios[clickedButton]);
        currentAudio = audio;

        audio.volume = volumeSlider.value / 100;
        audio.play();
    })
}

const volumeSlider = document.getElementById('volumeSlider');
volumeSlider.addEventListener('input', function(e){
    if(currentAudio){
        currentAudio.volume = e.target.value / 100;
    }
})