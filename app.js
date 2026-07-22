// ===============================
// Online Learning Website
// JavaScript File
// ===============================


// Welcome Message
window.onload = function () {

    console.log("Welcome to LaunchPad Live!");

};



// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const section = document.querySelector(
            this.getAttribute("href")
        );

        if(section){

            section.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});



// Button Hover Effect

const button = document.querySelector(".btn");

if(button){

    button.addEventListener("mouseover",()=>{

        button.style.boxShadow =
        "0 8px 20px rgba(0,119,204,0.4)";

    });


    button.addEventListener("mouseout",()=>{

        button.style.boxShadow="none";

    });

}



// Course Cards Animation Delay

const cards =
document.querySelectorAll(".course-card");


cards.forEach((card,index)=>{

    card.style.animationDelay =
    `${index * 0.2}s`;

});



// Count Courses

const courseCount =
document.querySelectorAll("#courses .course-card").length;


const countElement =
document.getElementById("courseCount");


if(countElement){

    countElement.textContent =
    courseCount;

}




// ===============================
// Course Status
// ===============================


const today = new Date();


const courses = [

{
title:"Web Development",
startDate:"2026-08-10"
},

{
title:"Python Programming",
startDate:"2026-07-15"
},

{
title:"Graphic Design",
startDate:"2026-06-01"
}

];



const statusElements =
document.querySelectorAll(".status");
console.log(statusElements.length);



courses.forEach((course,index)=>{


const start =
new Date(course.startDate);


const diffTime =
start - today;


const daysLeft =
Math.ceil(
diffTime/(1000*60*60*24)
);



let status="";


if(daysLeft > 0){

status="Coming Soon";

}
else if(daysLeft >= -30){

status="Open";

}
else{

status="Closed";

}



console.log(course.title);
console.log(status);
console.log(daysLeft+" days");



if(statusElements[index]){

statusElements[index].textContent =
status;

}


});




// ===============================
// Sign Up Form
// ===============================


const form =
document.querySelector("#signup-form");


if(form){

form.addEventListener("submit",function(e){

e.preventDefault();


alert(
"Registration completed successfully!"
);


});

}



console.log("Website Loaded Successfully.");