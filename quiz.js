let list = [
    {
        question: "Which of the following is a JavaScript framework?",
        options: ["React", "Laravel", "Django", "Flask"],
        answer: "React"
    },
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<script src='...'>", "<js>", "<link>", "<javascript>"],
        answer: "<script src='...'>"
    },
    {
        question: "What will typeof NaN return in JavaScript?",
        options: ["number", "NaN", "undefined", "object"],
        answer: "number"
    },
    {
        question: "Which method is used to convert JSON data into a JavaScript object?",
        options: ["JSON.stringify()", "JSON.parse()", "JSON.convert()", "JSON.toObject()"],
        answer: "JSON.parse()"
    },
    {
        question: "Which CSS property is used to make text bold?",
        options: ["text-weight", "bold", "font-weight", "font-bold"],
        answer: "font-weight"
    },
    {
        question: "In JavaScript, which symbol is used for single-line comments?",
        options: ["<!-- -->", "##", "//", "**"],
        answer: "//"
    },
    {
        question: "Which of these is NOT a JavaScript data type?",
        options: ["boolean", "undefined", "float", "object"],
        answer: "float"
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Google", "Microsoft", "Netscape", "Oracle"],
        answer: "Netscape"
    },
    {
        question: "Which event occurs when a user clicks on an HTML element?",
        options: ["onmouseover", "onclick", "onchange", "onhover"],
        answer: "onclick"
    },
    {
        question: "Which function is used to print messages to the browser console?",
        options: ["console.print()", "console.log()", "print()", "log()"],
        answer: "console.log()"
    }
];

let start=document.getElementById('start');
let iblock=document.getElementById('Instructions');
let qblock=document.getElementById('questions');
let question=document.getElementById('question');
let options=document.getElementsByClassName('option');
let result=document.getElementById('result');
let time=document.getElementById('time');
qblock.style.display="none";
result.style.display="none";
let i=0;
let min=1;
let sec=59;
let flag=true;
let timer;
function startTimer()
{
    time.textContent='0'+min+':'+sec;
    time.style.color="red";
        timer=setInterval(function(){
        sec--;
        if (min==0 && sec==0){
            if (marks<11){
               start.textContent="Reattempt Quiz";
               result.textContent='Your score is ' + marks + ". You need to score at least 11 to pass. Try again!";
               min=1;
               sec=59;
               }
            else{
                if (marks>=11){
                    result.textContent='Your score is ' + marks + ". Congratulations! You have passed the quiz.";
                }
                else{
                    result.textContent='Your score is ' + marks + ". You need to score at least 11 to pass. Try again!";
                }
                start.style.display="none";
                  }
            result.style.display="none";
            time.style.display="none";
            qblock.style.display="none";
            result.textContent='Your score is ' + marks;
            i=0;
            flag=true;
            marks=0;
            min=1;
            sec=59;
            time.style.display="block";
            clearInterval(timer);
        }
        if (sec==0){
            min--;
            sec=59;
        }
        if (min<2){
            if (sec<10){
                time.textContent='0'+min+':0'+sec;
            }
            else{
                time.textContent='0'+min+':'+sec;
            }
            time.style.color="red";
        }
        else{
            if (sec<10){
                time.textContent='0'+min+':0'+sec;
            }
            else{
                time.textContent='0'+min+':'+sec;
            }
        }

    }, 1000);
}
start.onclick=function(){
    result.style.display="none";
    if(flag){
    startTimer();
    }
    flag=false;
   if(i==list.length){
    i=0;
    clearInterval(timer);
    qblock.style.display="none";
    result.style.display="block";
    time.style.display="none";
    if (marks<11){
        result.textContent='Your score is ' + marks + ". You need to score at least 11 to pass. Try again!";
        start.textContent="Reattempt Quiz";
        min=1;
        sec=59;
        time.style.display="block";
        time.style.color="black";
        flag=true;
        marks=0;
    }
    else{
        start.style.display="none";
        result.textContent='Your score is ' + marks + ". Congratulations! You have passed the quiz.";
        return;
    }
    return;
   }
    iblock.style.display="none";
    qblock.style.display="block";
    start.textContent="Next";
    question.textContent=i+1 + ". " + list[i].question;
    for(let j=0;j<options.length;j++){
        options[j].disabled=false;
        options[j].style.backgroundColor="white";
        options[j].textContent=list[i].options[j];
    }
    i++;
}
let marks=0;
for(let option of options){
    option.onclick=function(){
        if(option.textContent===list[i-1].answer){
            marks+=2;
            option.style.backgroundColor="lightgreen";
        }else{
            option.style.backgroundColor="red";
            for (let opt of options){
                if(opt.textContent===list[i-1].answer){
                    opt.style.backgroundColor="lightgreen";
                }
            }
            marks-=1;
        }
        for(let opt of options){
            opt.disabled=true;
        }
    }
}
