const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const heroText = document.getElementById("heroText"); 

document.addEventListener("scroll",()=>{
    let value=window.scrollY;
    heroText.style.marginTop = value * 1.1 + "px";
    two.style.top=value*0.4 + "px";
    three.style.top=value*0.6 + "px";
    four.style.top=value*0.8+ "px";
    five.style.top=value*1+"px";
    six.style.top=value*1.2+"px";
    seven.style.top=value*1.4+"px";
    eight.style.top=value*1.6+"px";
    nine.style.bottom=-value*4+"px";
})