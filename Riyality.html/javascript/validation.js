//1//


// function checkName(){
// 	var onlychar = /^[a-z]+$/i;

// 	var name = document.getElementById("name").value;

// 	if(name.match(onlyChar)){
// 		alert("Correct Name");
// 	}else{
// 		alert("wrong Name");
// 	} 
// }



//2//

 //   function checkName(){

// 	var onlychar = /^[a-z]+$/i;

 // 	var name = document.getElementById("name").value;

 // 	if(name.match(onlyChar)){
 // 	   document.getElementById("errMsg").innerHTML = "";
 // 	}else{
 // 		document.getElementById("errMsg").innerHTML = "Only Character Allowed";
 // 	} 

 // }


 //3//

 // function checkName(){

// 	var onlychar = /^[a-z]+$/i;

 // 	var name = document.getElementById("name").value;

 // 	if(name.match(onlyChar)){
 // 	   document.getElementById("errMsg").style.display = "none";
 // 	}else{
 // 		document.getElementById("errMsg").style.display = "block";
 // 	} 

 // }




//4//

function checkPin() {

	var onlyNumber = /^\d+$/;

 	var pin = document.getElementById("pin").value;

 	if(!(pin.match(onlyNumber))){
 	   document.getElementById("pin").value = "";
 	   } 

 }