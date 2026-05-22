"use strict";

const books = document.querySelectorAll(".book");
const bg = document.querySelector("body");
const bookThree = document.querySelectorAll("h2");
const advertisement = document.querySelector(".adv");
const chapters = document.querySelectorAll("ul");
const ulForBook0 = chapters[0];
const item = ulForBook0.children;
const ulForBook5 = chapters[5];
const item5 = ulForBook5.children;
const ulForBook2 = chapters[2];
const item2 = ulForBook2.children;
const newElem = document.createElement("li");

books[0].before(books[1]);
books[2].before(books[4]);
books[2].before(books[3]);
books[2].before(books[5]);

bg.classList.add("new_bg");

bookThree[4].textContent = "Книга 3. this и Прототипы Объектов";
bookThree[4].classList.add("booksTitleColor");

advertisement.remove();

item[4].before(item[6]);
item[5].before(item[8]);
item[9].after(item[2]);

item5[2].before(item5[9]);
item5[3].before(item5[4]);
item5[4].before(item5[5]);
item5[8].after(item5[6]);

newElem.textContent = "Глава 8: За пределами ES6";
ulForBook2.append(newElem);

console.dir(books);
console.dir(bookThree);
console.dir(chapters);
console.dir(item);
console.dir(item5);
console.dir(item2);
