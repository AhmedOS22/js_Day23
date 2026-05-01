// let myInput = document.getElementById("dol");
// let myDiv = document.getElementsByClassName("result")[0]

// let dol;
// myInput.oninput = function (){
//      dol = myInput.value;
//      let egy = dol * 50;

//      myDiv.textContent = `${dol} USD Dollar = ${egy} Egyptian Pound`
// }

// let myDiv1 = document.querySelector(".one")
// let myDiv2 = document.querySelector(".two")

// console.log(myDiv1)
// console.log(myDiv2)

// let temp = myDiv1.getAttribute("title")

// myDiv1.setAttribute("title",myDiv2.getAttribute("title"))
// myDiv2.setAttribute("title",temp)

// let text = myDiv1.textContent

// myDiv1.textContent = myDiv2.textContent
// myDiv2.textContent = text + "" +  myDiv2.getAttribute("title").length;

// console.log(myDiv2)
// console.log(myDiv1)

// let myImg = document.images;

// for (let i = 0 ; i <= myImg.length ; i++){
//     if (myImg[i].alt !== ""){
//         myImg[i].alt = "old"
//     }
//     else{
//         myImg[i].alt = "Elzero New"
//     }
//     console.log(myImg[i])
// }

// let myForm = document.querySelector("form");
// let elementsInput = document.querySelector("[name='elements']");
// let textInput = document.querySelector("[name='texts']");
// let typeInput = document.querySelector("[name='type']");
// let resultsDiv = document.querySelector(".results");

// myForm.onsubmit = function (e) {
//   e.preventDefault(); // يمنع الريفريش

//   // حذف العناصر القديمة
//   resultsDiv.innerHTML = "";

//   let count = elementsInput.value;
//   let text = textInput.value;
//   let type = typeInput.value.toLowerCase(); // مهم

//   for (let i = 1; i <= count; i++) {
//     let el = document.createElement(type);

//     el.className = "box";
//     el.title = "Element";
//     el.id = `id-${i}`;

//     el.textContent = text;

//     resultsDiv.appendChild(el);
//   }
// };

