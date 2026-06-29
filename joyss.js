console.log("JS BERHASIL DIMUAT");

function launchConfetti(){

    const container =
    document.getElementById("confetti");

    if(!container) return;

    for(let i=0;i<40;i++){

        const piece =
        document.createElement("div");

        piece.classList.add(
        "confetti-piece"
        );

        piece.style.left =
        Math.random()*100+"%";

        piece.style.top="-20px";

        piece.style.position=
        "absolute";

        piece.style.width="8px";
        piece.style.height="15px";

        piece.style.background=
        ["#ff69b4",
        "#ffd700",
        "#ffffff"]
        [Math.floor(Math.random()*3)];

        piece.animate([
            {
                transform:
                "translateY(0) rotate(0deg)"
            },
            {
                transform:
                "translateY(120vh) rotate(720deg)"
            }
        ],{
            duration:
            Math.random()*3000+3000
        });

        container.appendChild(piece);

        setTimeout(()=>{
            piece.remove();
        },6000);

    }

}
function createHeart(){

    const hearts =
    document.getElementById("hearts");

    if(!hearts) return;

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    const icons = [
        "💖",
        "💕",
        "🌸"
    ];

    heart.innerHTML =
    icons[
    Math.floor(
    Math.random()*icons.length
    )];

    heart.style.left =
    Math.random()*100+"%";

    heart.style.fontSize =
    (Math.random()*20+15)+"px";

    heart.style.animationDuration =
    (Math.random()*5+5)+"s";

    hearts.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

}
function createFallingImage(){

    const container =
    document.getElementById("falling-images");

    if(!container) return;

    const img =
    document.createElement("img");

    img.classList.add("falling-image");

    img.src =
    imageList[
    Math.floor(
    Math.random()*imageList.length
    )];

    img.style.left =
    Math.random()*100 + "%";

    img.style.width =
    (Math.random()*40 + 60) + "px";

    img.style.animationDuration =
    (Math.random()*6 + 6) + "s";

    img.style.transform =
    `rotate(${Math.random()*360}deg)`;

    container.appendChild(img);

    img.addEventListener("animationend", () => {
    img.remove();
});

}
const imageList = [

"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782646847957.png",
"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782646886232.png",
"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782646921349.png",
"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782646967350.png",
"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782647042694.png",
"https://rawcdn.githack.com/ariffirmanfirdaus/thessa/253f8c8c02622f96abce8837b83752f61f65f163/1782647135834.png"

];

let clicks = 0;
let heartInterval;
let imageInterval;

function openGift() {

    if(clicks >= 3) return;

clicks++;

    const gift = document.querySelector(".gift-box");
    const status = document.querySelector(".status");

    if(clicks === 1){

        gift.classList.add("glow1");

        status.innerHTML =
        "✨ Hmm... sepertinya masih terkunci";

    }

    else if(clicks === 2){

        gift.classList.remove("glow1");
        gift.classList.add("glow2");

        status.innerHTML =
        "💖 Sedikit lagi... satu klik lagi";

    }

    else if(clicks === 3){

        gift.classList.remove("glow2");
        gift.classList.add("glow3");

        

        status.innerHTML =
        "🎉 Hadiah berhasil dibuka!";

        setTimeout(() => {

            document.getElementById("gift-section").style.display = "none";

            document.getElementById("message-section").style.display = "flex";
launchConfetti();

heartInterval = setInterval(createHeart,600);

imageInterval = setInterval(createFallingImage,1500);
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }, 2000);
    }
}
    
    const blowBtn =
document.getElementById("blow-btn");

const flame =
document.getElementById("flame");

const wishText =
document.getElementById("wish-text");

blowBtn.addEventListener("click",()=>{

    blowBtn.disabled = true;

    blowBtn.style.opacity = ".5";

    blowBtn.innerHTML = "✨ Wish Made ✨";

    flame.innerHTML = "💨";

    wishText.innerHTML =
    "✨ Semoga semua harapanmu terkabul ✨";

    launchConfetti();

    setTimeout(()=>{

        document.getElementById("envelope")
        .style.display = "block";

    },1000);

});
    const letterText = `

Dear Thessa,

Hari ini kamu berusia 15 tahun.

Semoga setiap langkahmu dipenuhi kebahagiaan, kesehatan, dan orang-orang baik.

Terima kasih sudah menjadi pribadi yang luar biasa.

Happy Sweet fifteen 💖

`;

const openLetter =
document.getElementById("open-letter");

const typingText =
document.getElementById("typing-text");

const letter =
document.getElementById("letter");

openLetter.addEventListener("click",()=>{

    openLetter.disabled = true;
openLetter.style.display = "none";
    const envelope =
    document.getElementById("envelope");

    envelope.classList.add("open");

    letter.style.display = "block";

    setTimeout(()=>{

        letter.classList.add("show");

    },200);
typingText.innerHTML = "";
    let i = 0;

    const typing = setInterval(()=>{

        typingText.innerHTML +=
        letterText.charAt(i);

        i++;

        if(i >= letterText.length){

    clearInterval(typing);

    document.getElementById("wish-stars")
    .style.display = "block";

}

    },40);

});
    const wishes = [

"Semoga selalu sehat 💖",
"Semoga selalu bahagia 🌸",
"Semoga cita-citamu tercapai ✨",
"Semoga harimu menyenangkan 🌞",

"Semoga banyak rezeki 💰",
"Semoga makin percaya diri 🌷",
"Semoga selalu tersenyum 😊",
"Semoga dikelilingi orang baik 🤍",

"Semoga sukses sekolah 📚",
"Semoga impianmu tercapai ⭐",
"Semoga selalu beruntung 🍀",
"Semoga hidupmu penuh warna 🌈",

"Semoga selalu kuat 💪",
"Semoga panjang umur 🎂",
"Semoga banyak momen indah 📸",
"Happy Sweet Sixteen, Thessa 💖"

];

let openedStars = 0;
const stars =
document.querySelectorAll(".star");

const wishResult =
document.getElementById("wish-result");

stars.forEach((star,index)=>{

    star.addEventListener("click",()=>{

    if(star.innerHTML === "🌟"){
        return;
    }

    star.innerHTML = "🌟";

    star.style.transform =
    "scale(1.3)";

    star.style.filter =
    "drop-shadow(0 0 15px gold)";

    wishResult.innerHTML = `
    <h3>
    ⭐ Wish #${index+1}
    </h3>

    <p>
    ${wishes[index]}
    </p>
    `;

wishResult.animate([
{
opacity:0,
transform:"translateY(20px)"
},
{
opacity:1,
transform:"translateY(0)"
}
],{
duration:400
});

        openedStars++;

        document.getElementById("progress")
        .innerHTML =
        openedStars + " / 16 Wishes Opened";

        if(openedStars === 16){

            document.getElementById("final-message")
            .style.display = "block";
            launchConfetti();

        }
        
        

    });

});
const music =
document.getElementById("bgMusic");

const musicBtn =
document.getElementById("musicBtn");

let playing = false;

musicBtn.addEventListener("click",()=>{

    if(!playing){

        music.play();

        musicBtn.innerHTML =
        "🔇 Musik OFF";

        playing = true;

    }else{

        music.pause();

        musicBtn.innerHTML =
        "🔊 Musik ON";

        playing = false;

    }

});