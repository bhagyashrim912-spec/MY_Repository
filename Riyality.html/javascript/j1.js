//1]

//ID//

//var a = document.getElementById("head");
//console.log(a);
//console.log(a.innerHTML);



//2]

//CLASS NAME//

 //var a = document.getElementsByClassName("head");
 //console.log(a);

 //var a = document.getElementsByClassName("head")[1];
 //console.log(a.innerHTML);





//3]
//document.getElementById("head").innerHTML = "HELLO WORLD";
//document.getElementById("para").innerHTML = "This is paragraph";
//document.getElementById("h2").innerHTML = "This is paragraph";




//4]
//var a = document.getElementById("inp1").value;
//var b = document.getElementById("inp2").value;
//var c = document.getElementById("inp3").value;
//var d = document.getElementById("inp4").value;
//var e = document.getElementById("inp5").value;
//var f = document.getElementById("inp6").value;
//var g = document.getElementById("inp7").value;
//var h = document.getElementById("inp8").value;
//var i = document.getElementById("inp9").value;
//var j = document.getElementById("inp10").value;

//console.log(a)
//console.log(b)
//console.log(c)
//console.log(d)
//console.log(e)
//console.log(f)
//console.log(g)
//console.log(h)
//console.log(i)
//console.log(j)


//5]
//document.getElementById("papa").innerHTML = "Vitthal"
//document.getElementById("mummy").innerHTML = "Savita"
//document.getElementById("family").innerHTML = "DHODAMANI FAMILY"
//document.getElementById("mali").innerHTML = "DHODAMANI BROTHERS"




//Events

//6]

   //1] #On click 

//function a() {
//	alert("Welcome to Events");
//}





//7]

  //2] On dbl click

//function a() {
//	alert("Welcome to Events");
//}



//8]

	// #3] On mouse out

	//function a() {
	//alert("Welcome to Events");
//}




//9]

	// #4] On mouse over

	//function a() {
	//alert("Welcome to Events");
//}




//10]

// #5] On key up

//function a() {
	
	//var b = document.getElementId("name").value;
	//document.getElementId("head").innerHTML = b;
//}





//11]

// function a() {

// 	var a = document.getElementById("Name").value;
// 	var b = document.getElementById("Email").value;
// 	var c = document.getElementById("Address").value;
	


// 	document.getElementById("head1").innerHTML = a;
// 	document.getElementById("head2").innerHTML = b;
// 	document.getElementById("head3").innerHTML = c;
// }




//12]

// function a() {

// 	var a = document.getElementById("Name").value;
// 	var b = document.getElementById("Email").value;
// 	var c = document.getElementById("mobile no").value;
// 	var d = document.getElementById("roll no").value;
// 	var e = document.getElementById("collage name").value;
	


// 	document.getElementById("head1").innerHTML = a;
// 	document.getElementById("head2").innerHTML = b;
// 	document.getElementById("head3").innerHTML = c;
// 	document.getElementById("head4").innerHTML = d;
// 	document.getElementById("head5").innerHTML = e;
// }



//13]

function show(){

	var name = document.getElementById("name").value;
	document.getElementById("SetName").innerHTML = name;

	var designation = document.getElementById("designation").value;
	document.getElementById("SetDesign").innerHTML = designation;

	var adr = document.getElementById("adr").value;
	document.getElementById("SetAdr").innerHTML = adr;

	var company = document.getElementById("company").value;
	document.getElementById("SetCompany").innerHTML = company;

	var img = document.getElementById("image");
	    img.setAttribute("src","profile.png");
}