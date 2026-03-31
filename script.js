let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
  case 2:
    console.log("Tuesday");
  case 3:
    console.log("Wednesday");
  case 4:
    console.log("Thursday");
  default:
    console.log("today");

};



let eerr =[1,2,3,4,5];
let newarr= eerr.some(n=> n===0);
console.log(newarr);

//destructuring
let arr=[1,2,3,4,5];
let [...val]=arr;

let arr1=[1,2,3,4,5];
let [a,c,d,,e,f]=arr1;
console.log(e);



let fruit=["apple","banana","orange"];
fruit.splice(2,0,'kiwi');
console.log(fruit);

let num=['a','b','c','d','e','f'];
let newnum = num.map(n => n.toUpperCase());
console.log(newnum);

let num1=[100,200,300,400,500,600,700,800,900,1000];
let newnum1 = num1.filter(n => n<500);
console.log(newnum1);


let num2=[100,200,300,400,500,600,700,800,900,1000];
let newnum2 = num2.reduce((acc, n) => acc+ n, 0);
console.log(newnum2);

let num3=[100,200,300,400,600,700,800,900,1000];
let newnum3 = num3.find(n => n>=500);
console.log(newnum3);

let num4=[100,200,300,400,600,700,800,900,1000];
let newnum4 = num4.some(n => n>=500);
console.log(newnum4);

let num5=[100,200,300,400,601,700,800,900,1000];
let newnum5 = num5.every(n => n%2===0);
console.log(newnum5);

//merge two array using spread operator
let arr2=[1,2,3];
let arr3=[4,5,6];
let mergedarr=[...arr2,...arr3];
console.log(mergedarr); 

// add india To start of this array using spread operator
let country=['usa','uk','canada'];
country=['india',...country];
console.log(country);
  
//clone the array not with reference 
let arr4=[1,2,3];
const clonearr=[...arr4];
console.log(clonearr);

//const name = user.name;
  //const age = user.age;
  //const { name, age } = user;
  
  //const { name: userName } = user;
//console.log(userName);

//Nested destructuring
//const { address: { city } } = person;
//console.log(city); // Delhi//

// ==========================
// 1. FORM VALIDATION
// ==========================
const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const firstName = document.querySelector("input[placeholder='Enter your first Name']");
        const lastName = document.querySelector("input[placeholder='Enter your last name']");
        const email = document.querySelector("input[placeholder='Enter your email']");
        const phone = document.querySelector("input[placeholder='+91']");
        const message = document.querySelector("textarea");

        if (!firstName.value || !lastName.value || !email.value || !phone.value) {
            alert("⚠ Please fill all required fields!");
            return;
        }

        if (!email.value.includes("@")) {
            alert("⚠ Enter a valid email!");
            return;
        }

        if (phone.value.length < 10) {
            alert("⚠ Enter a valid phone number!");
            return;
        }

        alert("✅ Form submitted successfully!");
        form.reset();
    });
}

// ==========================
// 2. CHARACTER COUNTER
// ==========================
const textarea = document.querySelector("textarea");
const charCount = document.getElementById("charCount");

if (textarea && charCount) {
    textarea.addEventListener("input", () => {
        let remaining = 200 - textarea.value.length;
        charCount.innerText = remaining + " characters remaining";
    });
}

// ==========================
// 3. SMOOTH SCROLL
// ==========================
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// ==========================
// 4. SCROLL ANIMATION
// ==========================
const elements = document.querySelectorAll(".card, .section");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;

        if (position < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// ==========================
// 5. BUTTON CLICK EFFECT
// ==========================
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        btn.style.transform = "scale(0.95)";
        setTimeout(() => {
            btn.style.transform = "scale(1)";
        }, 100);
    });
});

// ==========================
// 6. TYPING EFFECT
// ==========================
const typingElement = document.getElementById("typing");

if (typingElement) {
    const text = "FROM BEGINNER TO CREATOR";
    let i = 0;

    function typeEffect() {
        if (i < text.length) {
            typingElement.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeEffect, 80);
        }
    }

    typingElement.innerHTML = "";
    typeEffect();
};




















































