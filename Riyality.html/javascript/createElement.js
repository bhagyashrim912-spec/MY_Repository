//1//

// var a = document.createElement("h1");
//     a.innerHTML = "Hello World";

//  var box = document.getElementById("box");
//     	box.appendChild(a);


//1//

  // var a = document.createElement("h1");
  //     a.innerHTML = "Hello World";
  //     a.style.color = "black";

  // var box = document.getElementById("box");
  //     box.appendChild(a);



//1//

// var h1 = document.createElement("h1");
//     h1.innerHTML = "HELLO WORLD";

// var head2 = document.getElementById("head2");

// var box = document.getElementById("box");
//     box.insertBefore(h1,head2); // (newElement,oldElement)


//1//

// var h1 = document.createElement("h1");
//     h1.innerHTML = "HELLO WORLD";

// var head2 = document.getElementById("head2");

// var box = document.getElementById("box");
//     box.replaceChild(h1,head2); // (newElement,oldElement)



//1//

// var h1 = document.createElement("h1");
//     h1.innerHTML = "HELLO WORLD";

// var head2 = document.getElementById("head2");

// var box = document.getElementById("box");
//     box.removeChild(head2);


//2//

// function hideShow(){

//   var pwd = document.getElementById("pwd");
//   var type = pwd.getAttrubute("type");

//   if (type == "password") {
//       pwd.setAttribute("type","text");
//   }else{
//     pwd.setAttribute("type","password")
//   }
// }



//3//

// function showForm() {

//   var form = document.createElement("form");

//   var label1 = document.createElement("label");
//       label1.innerHTML = "First Name :";
//       form.appendChild(label1);

//   var inp1 = document.createElement("input");
//       inp1.setAttribute("type","text");
//       inp1.setAttribute("placeholder","Enter Name here");
//       form.appendChild(inp1);

//        var box = document.getElementById("box");
//        box.appendChild(form);
//         }



//4//


// function stop() {
//   alert("Booom.....")
// }

//  setTimeOut(show,5000);



// function stop() {
//   clearTimeout(a)
// }

// var a = setTimeOut( function () {
//     alert("Booom.....")

// },2000);




//5//

// function  submit() {
 
//  document.getElementById("msg").style.display = "block";
// }

// var a = setTimeout(function () {
//   document.getElementById("msg").style.display = "none";
// },5000);



//6//

var count = 0;
var a;

function start() {
  a = setInterval( function () {

    document.getElementById("cnt").innerHTML = count;
    count++;
  },500);
}

function stop() {
  clearInterval(a);
}

function reset() {
  count = 0;
  document.getElementById("cnt").innerHTML = count;
}