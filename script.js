let display = document.querySelector(".dis");
let next = document.querySelector("#btn-Next");
let cancle = document.querySelector("#btn-Cancle");

console.log(cancle);

let totalWords = 0;
let totalWpm = 0;
let totalCorrectWord = 0;
let totalTypeWord = 0;


let idx = 0;
let el;


  let texts = [
    // Set 1
    "The quick brown fox jumps over the lazy dog",
    "A small bird flies across the beautiful blue sky",
    "Every student should practice typing with all ten fingers",
    "My father bought five dozen fresh apples from the market",
    "The young boy quickly opened the wooden box near the window",
    "Learning new skills requires patience, dedication, and regular practice",
    "Technology makes our daily lives easier, faster, and more productive",
    "She quickly packed her bags before leaving for the journey",
    "Good typing speed comes from accuracy, consistency, and confidence",
    "Practice every day to improve your typing speed and accuracy",
    "The sun rises slowly behind the mountains on a beautiful morning",
    "A clever student always tries to learn something new every day",
    "The little girl was reading an interesting book under the tree",
    "Hard work and determination can help you achieve your biggest goals",
    "My brother enjoys playing football with his friends every evening",
    "The colorful flowers in the garden attract many beautiful butterflies",
    "Regular exercise keeps our body healthy and our mind fresh",
    "The teacher explained the difficult lesson with simple examples",
    "A good programmer writes clean code and solves problems efficiently",
    "Never stop learning because knowledge opens the door to success",
  
    // Set 2
    "The quick brown fox jumps over the lazy dog near the river",
    "Five amazing wizards quickly packed their boxes before dawn",
    "Jack enjoys solving complex puzzles with his quick thinking",
    "A brave explorer found a mysterious jewel beneath the rocky cliff",
    "The wizard quickly fixed the broken magical box with great skill",
    "Bright stars quietly shimmer above the frozen mountain peaks",
    "Crazy foxes jump over lazy dogs while birds fly across the sky",
    "Quickly grab the extra wooden box before the wizard arrives",
    "The five boxing wizards jump quickly over the lazy dog",
    "A quiet explorer discovered six amazing jewels near the beach",
    "Every quick fox jumps bravely over the lazy brown dog",
    "The wizard mixed five exotic spices inside a magical jar",
    "Bright yellow zebras quickly jump over frozen wooden logs",
    "Jack found a quirky box filled with amazing golden jewels",
    "Five dozen bright stars sparkle above the quiet jungle",
    "The quick explorer grabbed his backpack and ventured into the jungle",
    "A magical fox quietly jumps across the frozen river",
    "The clever wizard quickly transforms ordinary objects into jewels",
    "Six brave knights quickly gathered beside the ancient castle",
    "A curious boy discovered a strange puzzle inside the wooden box",
  
    // Set 3
    "Quick brown foxes jump over lazy dogs near the quiet village",
    "The wizard carefully mixed six bright colors into a magical potion",
    "Jack quickly packed his exotic clothes before the journey began",
    "Five curious explorers discovered a hidden treasure beneath the jungle",
    "The amazing queen enjoyed a beautiful journey through the quiet valley",
    "Bright orange foxes quickly jump across the frozen wooden bridge",
    "A clever magician performed extraordinary tricks before the audience",
    "The quick athlete jumped over six wooden hurdles during practice",
    "Every brave explorer must quickly adapt to unexpected challenges",
    "The friendly wizard prepared a magical feast for the royal family",
    "Six yellow ducks quickly crossed the frozen bridge near the lake",
    "A young explorer found beautiful quartz rocks inside the cave",
    "The quick brown rabbit jumped over five lazy dogs",
    "Jack discovered an extraordinary puzzle inside his grandfathers wooden box",
    "Bright fireworks illuminated the quiet village during the celebration",
    "The wizard quickly changed ordinary stones into beautiful jewels",
    "Five energetic children played exciting games in the backyard",
    "A mysterious fox quietly explored the abandoned wooden house",
    "Quick thinking helps brave explorers overcome difficult challenges",
    "The beautiful queen enjoyed fresh juice beside the quiet beach",
  
    // Set 4
    "The quick brown fox jumps over the lazy dog every morning",
    "Five magical wizards quickly explore the ancient jungle together",
    "Jack bought six exotic plants from the beautiful flower market",
    "A brave knight quickly rescued the queen from the dangerous castle",
    "The young explorer discovered a fascinating world beyond the mountains",
    "Bright golden stars quietly shine above the peaceful village",
    "Quick brown rabbits enjoy jumping across the frozen wooden bridge",
    "The clever student quickly solved every complex mathematical puzzle",
    "Six brave explorers journeyed through the mysterious jungle at night",
    "A magical wizard created extraordinary objects using ancient knowledge",
    "The quick athlete practices every day to improve his performance",
    "Five beautiful butterflies quietly fly above the colorful garden",
    "Jack quickly grabbed his jacket before exploring the frozen valley",
    "A curious fox discovered six bright jewels near the river",
    "The wizard prepared a delicious feast with exotic spices",
    "Bright yellow flowers grow beside the quiet wooden fence",
    "Every successful journey requires courage, patience, and determination",
    "The quick brown dog jumped over five lazy sleeping foxes",
    "A mysterious journey began when Jack discovered the golden box",
    "Six energetic friends quickly organized an exciting adventure",
  
    // Set 5
    "The quick brown fox jumps over the lazy dog beside the river",
    "Jack quickly discovered five amazing jewels inside the wooden box",
    "A brave explorer crossed the frozen valley during a quiet evening",
    "The magical wizard prepared exotic food for six hungry travelers",
    "Bright yellow stars sparkle above the quiet mountain village",
    "Five curious children quickly solved the mysterious puzzle together",
    "The clever fox jumped across the rocky bridge near the jungle",
    "A beautiful queen enjoyed fresh fruit beside the quiet lake",
    "Quick thinking and hard work create extraordinary opportunities",
    "The wizard transformed six ordinary stones into sparkling jewels",
    "Jack explored the mysterious forest with his brave friends",
    "Five energetic puppies quickly chased a brown fox across the garden",
    "The young magician performed amazing tricks with colorful objects",
    "Bright fireworks quickly illuminated the quiet city during the festival",
    "A curious explorer discovered an ancient box beneath the frozen ground",
    "The quick brown rabbit jumped over six lazy sleeping dogs",
    "Every brave student should practice typing with proper finger placement",
    "Six magical creatures quietly explored the beautiful enchanted forest",
    "Jack quickly packed five dozen books before leaving for the journey",
    "The extraordinary wizard created a beautiful world using magical powers"
  ];


let refSpan = new Array();
let sentence ;






//setext funtion for set text into the display
function setText(){
  display.innerHTML = "<span id='play'> &#x25BA;</span>";
  refSpan = [];
  idx = 0;
  totalCorrectWord = 0;
  totalTypeWord = 0;
  
  let val1 = Math.floor(Math.random()*texts.length);
  let val2 = Math.floor(Math.random()*texts.length);
  let val3 = Math.floor(Math.random()*texts.length);
  
 sentence = texts[val1]+ "\u21B2\n\n"+ texts[val2] + "\u21B2\n\n" +  texts[val3] + "\u21B2";
  
  //crate arr of each word form sentence
  let wrodArr = sentence.split(" ");

  //travers on each word of arr
  wrodArr.forEach((words) => {

    //convert each word into latter of array
      let latterArr = words.split("");

      //transvers on each latter 
      latterArr.forEach((latters) =>{

        //crate a span tag for each latter
        let span = document.createElement("span");
        span.textContent = latters;

        //append into display 
        display.appendChild(span);

        //store their reference in refSpan array
        refSpan.push(span);
      });

      //adding space between each word complete
      let span = document.createElement("span");
      span.textContent = " ";
      display.appendChild(span);
      refSpan.push(span);
   
  });
}


setText();
display.focus();

next.addEventListener("click", function(e){
    setText();
    display.focus();
    startTimer();
})


cancle.addEventListener("click", function() {
  display.textContent = "";
});










// function 2  check correct or change color of each word according to their type value;

display.addEventListener("keydown", function(events){
  handelKeyboard(events);

  if(idx+1 === sentence.length){
    setText();
  }
  
  
  
  if(events.key === "Enter"){
    if(refSpan[idx].textContent === "↲"){
      refSpan[idx].style.color = "white";
      refSpan[idx+1].style.textDecoration = "underline";
      totalWords++;

        for(let i=0; i<3; i++){
          playkeyMove();
        }
        idx += 3;
      }
      
    }else if(/^[a-zA-Z ,. ]$/.test(events.key)){

        if(events.key === refSpan[idx].textContent){
            refSpan[idx].style.color = "white";
            refSpan[idx+1].style.textDecoration = "underline";
            playkeyMove();
            idx++;
            totalWords++;
            totalWpm++;
            totalTypeWord ++;
            totalCorrectWord++;
      
          }else{
            refSpan[idx].style.color = "red";
            refSpan[idx].style.textDecoration = "underline";


            //effect on keyborad
            let key = events.code;
            let element = document.getElementById(key);
            let Eltext = element.textContent;
            element.textContent = "X";
            element.style.color = "red";

            setTimeout(() => {
                element.textContent = Eltext;
                element.style.color = "white";
                
            }, 500);

            
            totalTypeWord ++;
          }
    }
});



function playkeyMove(){
  let play = document.getElementById("play");

  if (play.nextElementSibling) {
      play.parentElement.insertBefore(
          play.nextElementSibling,
          play
      );
  }
  play = play.nextElementSibling;
}











// wpm calculation 

let timer = document.getElementsByClassName("label");
let clawpm = document.querySelector(".wps");
let accuracy = document.querySelector(".acuracy");


setInterval(() => {
  let words = totalWords;

  for (let i = 0; i < timer.length; i++) {
    timer[i].style.backgroundColor = "";
}

  if (words >= 30) {
    for (let i = 0; i < 5; i++) {
      timer[i].style.backgroundColor = "red";
    }

  } else if (words >= 25) {
    for (let i = 0; i < 4; i++) {
      timer[i].style.backgroundColor = "red";
    }

  } else if (words >= 20) {
    for (let i = 0; i < 3; i++) {
      timer[i].style.backgroundColor = "red";
    }

  } else if (words >= 10) {
    for (let i = 0; i < 2; i++) {
      timer[i].style.backgroundColor = "red";
    }

  } else if (words >= 8) {
    timer[0].style.backgroundColor = "red";
  }

  totalWords = 0;

}, 5000);





//display wpm on screen
setInterval(() => {
  clawpm.textContent = "WPM : "+Math.floor((totalWpm /30)*60);
  
  let accr = Math.floor((totalCorrectWord / totalTypeWord ) * 100);
  let accu = Number.isNaN(accr) ? 0 : accr;

  accuracy.textContent = "Accuracy: "+accu +"% ";
  console.log(accr);

  totalWpm = 0; 
}, 30000);
  













// ========================================================================================

function handelKeyboard(events) {

  let key = events.code;
   el = document.getElementById(key);
  el.style.opacity = 0.5;
}

function removehandelKeyboard(events){
      let key = events.code;
      let el = document.getElementById(key);
      el.style.opacity = 1;
}

display.addEventListener("keyup", removehandelKeyboard);
























