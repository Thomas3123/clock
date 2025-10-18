const $ = thi => document.querySelector(thi);
const $$ = those => document.querySelectorAll(those);
const $$$ = the => document.createElement(the);

const clock = $("#clock");

const seconds = $(".seconds")
const minutes = $(".minutes")
const hour = $(".hours")

const rows = 12
const gradesPerRow = 360/rows;

var secsRow = 0;
var minsRow = 0;
var hoursRow = 0;

for(let i = 0; i < rows; i++){
 let row = $$$("div");
     row.style.rotate = `${gradesPerRow*i}deg`;
     row.classList.add("row")
     
 clock.appendChild(row)
}

var date = new Date();

let secs;
let mins;
let hours;

let timer = setInterval(e => {
 date = new Date();
 secs = date.getSeconds();
 
 mins = date.getMinutes();
 
 hours = date.getHours();
 
 secsRow = Math.floor(360/60 * secs)
 minsRow = Math.floor(360/60 * mins)
 hoursRow = Math.floor((360/12) * hours)
 
 console.log(hours, hoursRow)
 
 seconds.style.rotate = `${secsRow}deg`
 minutes.style.rotate = `${minsRow}deg`
 hour.style.rotate = `${hoursRow}deg`
}, 1000)