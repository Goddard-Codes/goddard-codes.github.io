// store ref to h1 in myheading variable
//const myHeading = document.querySelector("h1");
// update the text content of h1
//myHeading.textContent = "Hello World!";
const myImage = document.querySelector("img"); //declare img

myImage.addEventListener("click", () => { //listen for click if this happens then
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/oregon-forest.jpg") {
        myImage.setAttribute("src","images/Oymyakon_forests.jpg")
    } else {
        myImage.setAttribute("src","images/oregon-forest.jpg")
    }



});

let myButton = document.querySelector("button"); //declare button and h1
let myHeading = document.querySelector("h1"); // button will be clicked to change h1





function setUserName() {
    const myName = prompt("Please enter your name.");
    if (!myName) {
        setUserName();      // this recursively calls itself so if the user ever stops
    }
    else {

    localStorage.setItem("name", myName);
    myHeading.textContent = `Welcome, ${myName}`;
    }
}



if (!localStorage.getItem("name")) { // initial check when the system loads up
  setUserName();
} 
else {
    const storedName = localStorage.getItem("name");
    myHeading.textContent = `Welcome, ${storedName}`;
}



myButton.addEventListener("click", () => {  // for the rest of time check if they attemp to change their name
  setUserName();
});