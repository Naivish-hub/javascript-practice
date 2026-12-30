// //give document as html
// console.log(document)
// var a="navdeesh"
// console.log(window.a)
//   //gives document as object
// console.dir(document)                        


// // document.body.style.backgroundColor="red";
// // document.body.innerHTML="<h1>Navdeesh</h2>"


// // for (var i = 0; i < document.body.children.length; i++) {
// //     document.body.children[i].style.backgroundColor = "red";
// //     document.body.children[i].textContent="Navdeesh";
// // }

// //Traversing

// var dom= document.childNodes[1]
// var body=dom.childNodes[2]
// // console.dir(body.childNodes)
// var lastelement=body.childNodes[4];
// lastelement.style.backgroundColor="red"
// // console.dir(lastelement)



const heading=document.getElementsByClassName("heading");
for(var i=0;i<=heading.length-1;i++){
    heading[i].innerHTML="Navdeesh"
    heading[i].style.color="red"
}   


