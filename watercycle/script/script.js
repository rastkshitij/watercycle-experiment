let popup=document.getElementById("popup");
let evaporateBtn=document.querySelector(".evaporateBtn");
let condensationBtn=document.querySelector(".condensationBtn");
let precipitationBtn=document.querySelector(".prec-Btn");
evaporateBtn.addEventListener("click",evaporation);
condensationBtn.addEventListener("click",condensation);
precipitationBtn.addEventListener("click",precipitation);

condensationBtn.disabled = true;
precipitationBtn.disabled = true;
function openPopup(){

    popup.style.display="flex";

}

function closePopup(){

    popup.style.display="none";

}

window.onclick=function(event){

    if(event.target==popup){

        popup.style.display="none";

    }

}


function evaporation(){
    const vapor = document.getElementById("vapors");
    const evporText = document.getElementById("evporText");
const cloud = document.getElementById("evapoCloud");
    evporText.style.display = "block";
evporText.style.display = "block";

    let cloudOpacity = 0;

clearInterval(cloud.fadeAnimation);

cloud.fadeAnimation = setInterval(() => {

    cloudOpacity += 0.01;   // smaller = slower fade

    if (cloudOpacity >= 1) {
        cloudOpacity = 1;
        clearInterval(cloud.fadeAnimation);
    }

    cloud.setAttribute("opacity", cloudOpacity);

}, 50);

    // User controls
    const temp = parseInt(
        document.getElementById("temperature").value
    );

    const humidity = parseInt(
        document.getElementById("humidity").value
    );


    // Dynamic physics
    let speed =
        1 + (temp / 20) - (humidity / 100);

    if(speed < 0.5) speed = 0.5;


    let duration =
        5000 - (temp * 40) + (humidity * 20);

    if(duration < 2000) duration = 2000;


    let pathHeight =
        120 + (temp * 2) - humidity;

    if(pathHeight < 80) pathHeight = 80;



    const currentTransform =
        vapor.transform.baseVal.consolidate();

    let startX = 0;
    let startY = 0;


    if (currentTransform) {
        startX = currentTransform.matrix.e;
        startY = currentTransform.matrix.f;
    }


    let offset = 0;

    clearInterval(vapor.animation);


    vapor.animation = setInterval(() => {

        // Move upward
        offset -= speed;


        // Restart from bottom
        if (Math.abs(offset) >= pathHeight) {
            offset = 0;
        }


        vapor.setAttribute(
            "transform",
            `translate(${startX} ${startY + offset})`
        );


        // Fade while rising
        let opacity =
            1 - (Math.abs(offset) / pathHeight);

        vapor.setAttribute(
            "opacity",
            opacity
        );

    }, 25);



    // Stop animation
    setTimeout(() => {

        clearInterval(
            vapor.animation
        );
const finalY = startY - 150;   // adjust value if needed

vapor.setAttribute(
    "transform",
    `translate(${startX} ${finalY})`
);
        vapor.setAttribute(
            "opacity",
            "1"
        );

        // evporText.style.display = "none";
        condensationBtn.disabled =  false

    }, 5000);
    setTimeout(() => {
        updateObservation(

    "Clouds form when warm, moist air rises, cools, and condenses.",

    "During evaporation, heat from the sun increases the temperature of water present in rivers, lakes, and oceans. This causes water molecules to gain energy and escape into the atmosphere as water vapor. Adjust temperature and humidity to observe how evaporation changes."

);
    }, 1000);

}


function condensation() {

    const droplets =
        document.getElementById(
            "condensationDroplet"
        );

    const text =
        droplets.querySelector(
            ".condenstio-text"
        );


    droplets.style.display = "block";


    let opacity = 0;

    const duration = 3000; // smoother


    const startTime =
        performance.now();



    function fade(now) {

        let progress =
            (now - startTime) /
            duration;


        if(progress > 1){
            progress = 1;
        }


        // Smooth ease-in-out
        opacity =
            0.5 -
            0.5 *
            Math.cos(
                progress * Math.PI
            );


        droplets.setAttribute(
            "opacity",
            opacity
        );


        text.setAttribute(
            "opacity",
            opacity
        );


        if(progress < 1){

            requestAnimationFrame(
                fade
            );

        }

    }


    document.querySelector(
        ".cloud-text"
    ).style.display = "none";


    requestAnimationFrame(
        fade
    );
setTimeout(() => {
    updateObservation(

    "As water vapor cools, it condenses into tiny droplets, forming clouds.",

    "As the warm water vapor rises higher into the atmosphere, it encounters cooler air. The vapor loses heat energy and changes into tiny liquid droplets. These droplets gather together to form visible clouds in the sky."

);
}, 1000);

setTimeout(() => {
    precipitationBtn.disabled = false
}, 5000);
}


function precipitation(){

    const cloud = document.getElementById("cloud1");
    const rainGroup = document.getElementById("rain");
    const arrow = document.getElementById("cloudMoveArrow");
    const label =
        document.getElementById(
            "precipitationLabel"
        );

    if (!cloud || !rainGroup || !arrow) return;


    const cloudText =
        cloud.querySelector("text");

    if (cloudText) {
        cloudText.textContent = "Rain";
    }


    const drops =
        cloud.querySelectorAll(".drop");


    // Initial hidden
    label.style.opacity = "0";
    arrow.style.opacity = "0";
    cloud.style.opacity = "0";




    // STEP 1 : Label
    setTimeout(() => {

        label.style.transition =
            "opacity 1.5s ease";

        label.style.opacity = "1";

    }, 500);





    // STEP 2 : Arrow
    setTimeout(() => {

        arrow.style.transition =
            "opacity 1.5s ease";

        arrow.style.opacity = "1";



        const currentArrowTransform =
            arrow.transform.baseVal.consolidate();

        let arrowX = 0;

        if(currentArrowTransform){
            arrowX =
            currentArrowTransform.matrix.e;
        }


        clearInterval(
            arrow.arrowAnimation
        );


        arrow.arrowAnimation =
        setInterval(() => {

            arrowX += 1.2;

            arrow.setAttribute(
                "transform",
                `translate(${arrowX},0) rotate(180 495 120)`
            );


            if(arrowX >= 60){
                arrowX = 0;
            }

        },20);


    }, 1500);







    // STEP 3 : Cloud
    setTimeout(() => {

        cloud.style.transition =
            "opacity 2s ease";

        cloud.style.opacity = "1";


        let scale = 1;
        let growing = true;


        clearInterval(
            cloud.cloudAnimation
        );


        cloud.cloudAnimation =
        setInterval(() => {

            if(growing){

                scale += 0.0015;

                if(scale >= 1.08){
                    growing = false;
                }

            } else {

                scale -= 0.0015;

                if(scale <= 1){
                    growing = true;
                }
            }


            cloud.setAttribute(
                "transform",
                `translate(-120,-40) scale(${scale})`
            );

        },20);


    }, 2500);








    // STEP 4 : Rain
   setTimeout(() => {

    drops.forEach(drop => {

        let offsetY = 0;


        clearInterval(
            drop.rainAnimation
        );


        drop.rainAnimation =
        setInterval(() => {

            // Faster fall
            offsetY += 6;


            // Move drop/arrow
            drop.setAttribute(
                "transform",
                `translate(0,${offsetY})`
            );


            // Smooth fade near ground
            let opacity =
                1 - (offsetY / 700);


            if(opacity < 0){
                opacity = 0;
            }


            drop.setAttribute(
                "opacity",
                opacity
            );


            // Restart after reaching land
            if(offsetY >= 700){

                offsetY = 0;

                drop.setAttribute(
                    "opacity",
                    "1"
                );
            }

        },20);

    });

}, 3500);




    // Stop after 8 sec
    setTimeout(() => {

    clearInterval(
        cloud.cloudAnimation
    );

    clearInterval(
        arrow.arrowAnimation
    );


    // Reset cloud
    cloud.setAttribute(
        "transform",
        "translate(-120,-40)"
    );


    // Keep drops visible slightly below cloud
    drops.forEach(drop => {

        clearInterval(
            drop.rainAnimation
        );


        // Stop below cloud
        drop.setAttribute(
            "transform",
            "translate(0,80)"
        );


        // Keep visible
        drop.setAttribute(
            "opacity",
            "1"
        );

    });

}, 8000);

setTimeout(() => {
    updateObservation(

    "When clouds become saturated, the water droplets combine and fall as rain.",

    "Inside the clouds, tiny water droplets continuously collide and merge. As they become larger and heavier, the cloud can no longer hold them. Gravity pulls these droplets downward as rainfall, completing an important stage of the water cycle."

);
}, 1000);

}




let systemFemaleVoice = null;


// Load available system voices
function loadFemaleVoice(){

    const voices =
        speechSynthesis.getVoices();


    systemFemaleVoice =

        voices.find(v =>
            v.name.includes("Samantha")
        )

        ||

        voices.find(v =>
            v.name.includes("Zira")
        )

        ||

        voices.find(v =>
            v.name.includes("Jenny")
        )

        ||

        voices.find(v =>
            v.name.includes("Aria")
        )

        ||

        voices.find(v =>
            v.name.includes(
                "Google UK English Female"
            )
        )

        ||

        voices.find(v =>
            v.name.toLowerCase()
            .includes("female")
        )

        ||

        voices[0];

}


speechSynthesis.onvoiceschanged =
loadFemaleVoice;


loadFemaleVoice();




function updateObservation(text=""  , speechText){

    const observation =
        document.getElementById(
            "observationText"
        );


    // Update UI text
    observation.textContent =
        text;


    // Stop old speech
    speechSynthesis.cancel();


    const speech =
        new SpeechSynthesisUtterance(
            speechText
        );


    // Soft feminine tone
    speech.rate = 0.82;

    speech.pitch = 1.35;

    speech.volume = 0.9;


    // Use selected female voice
    if(systemFemaleVoice){

        speech.voice =
            systemFemaleVoice;

    }


    speechSynthesis.speak(
        speech
    );

}
 

function startSimulation(){

    const modal =
        document.getElementById(
            "welcomeModal"
        );


    modal.style.transition =
        "all .6s ease";


    modal.style.opacity =
        "0";


    setTimeout(()=>{

        modal.style.display =
            "none";

    },600);

    setTimeout(() => {
        updateObservation(
            "Welcome to the water cycle experiment! Adjust the temperature and humidity sliders, then click each step to see how it affects the process. Observe carefully how water evaporates, condenses, and precipitates. "   , "Welcome to the water cycle experiment! Adjust the temperature and humidity sliders, then click each step to see how it affects the process. Observe carefully how water evaporates, condenses, and precipitates.");
    }   , 1000);

}
// updateObservation("hello, welcome to the water cycle experiment. Adjust the temperature and humidity sliders, then click each step to see how it affects the process. Observe carefully and write down your findings in the box below. Let's explore the amazing journey of water together!");

const resetBtn = document.getElementById("resetBtn");

resetBtn.addEventListener("click", resetExperiment);

resetBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("welcomeModal").style.display = "none";
    window.location.reload();
});