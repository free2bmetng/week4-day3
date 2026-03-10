"use strict";

console.log("test");

const label = document.getElementById("label");

const slide1 = document.getElementById("slide1");
const slide2 = document.getElementById("slide2");
const slide3 = document.getElementById("slide3");
const slide4 = document.getElementById("slide4");
const slide5 = document.getElementById("slide5");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const btn1 = document.getElementById("btn1");
const btn2 = document.getElementById("btn2");
const btn3 = document.getElementById("btn3");
const btn4 = document.getElementById("btn4");
const btn5 = document.getElementById("btn5");

function image1() {
  slide1.classList.remove("hidden");
  prevBtn.classList.add("hidden");
  slide2.classList.add("hidden");
  slide3.classList.add("hidden");
  slide4.classList.add("hidden");
  slide5.classList.add("hidden");
  btn1.classList.remove("hidden");
  btn2.classList.remove("hidden");
  btn3.classList.remove("hidden");
  btn4.classList.add("hidden");
  btn5.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  label.textContent = "James";
}

function image2() {
  slide1.classList.add("hidden");
  prevBtn.classList.add("hidden");
  slide2.classList.remove("hidden");
  slide3.classList.add("hidden");
  slide4.classList.add("hidden");
  slide5.classList.add("hidden");
  btn1.classList.remove("hidden");
  btn2.classList.remove("hidden");
  btn3.classList.remove("hidden");
  btn4.classList.add("hidden");
  btn5.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  label.textContent = "Angela";
}

function image3() {
  slide1.classList.add("hidden");
  prevBtn.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide3.classList.remove("hidden");
  slide4.classList.add("hidden");
  slide5.classList.add("hidden");
  btn1.classList.add("hidden");
  btn2.classList.remove("hidden");
  btn3.classList.remove("hidden");
  btn4.classList.remove("hidden");
  btn5.classList.add("hidden");
  nextBtn.classList.remove("hidden");
  label.textContent = "Carter";
}

function image4() {
  slide1.classList.add("hidden");
  prevBtn.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide3.classList.add("hidden");
  slide4.classList.remove("hidden");
  slide5.classList.add("hidden");
  btn1.classList.add("hidden");
  btn2.classList.add("hidden");
  btn3.classList.remove("hidden");
  btn4.classList.remove("hidden");
  btn5.classList.remove("hidden");
  nextBtn.classList.remove("hidden");
  label.textContent = "Dustin";
}

function image5() {
  slide1.classList.add("hidden");
  prevBtn.classList.remove("hidden");
  slide2.classList.add("hidden");
  slide3.classList.add("hidden");
  slide4.classList.add("hidden");
  slide5.classList.remove("hidden");
  btn1.classList.add("hidden");
  btn2.classList.add("hidden");
  btn3.classList.remove("hidden");
  btn4.classList.remove("hidden");
  btn5.classList.remove("hidden");
  nextBtn.classList.add("hidden");
  label.textContent = "Amy";
}

btn1.addEventListener("click", () => {
  image1();
});

btn2.addEventListener("click", () => {
  image2();
});

btn3.addEventListener("click", () => {
  image3();
});

btn4.addEventListener("click", () => {
  image4();
});

btn5.addEventListener("click", () => {
  image5();
});

prevBtn.addEventListener("click", () => {
  image1();
});

nextBtn.addEventListener("click", () => {
  image5();
});
