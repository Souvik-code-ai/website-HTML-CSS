function handleNavButton(){
    const navButton=document.querySelector("#navButton");
    navButton.style.display="none";
    const closeButton=document.querySelector("#closeButton");
    closeButton.style.display="block";
    const smallNavBar=document.querySelector("#smallNavBar");
    smallNavBar.style.display="flex";

}
function handleCloseButton(){
     const navButton=document.querySelector("#navButton");
    navButton.style.display="block";
    const closeButton=document.querySelector("#closeButton");
    closeButton.style.display="none";
     const smallNavBar=document.querySelector("#smallNavBar");
    smallNavBar.style.display="none";
    // e.stopPropagation();

}
// function handleBody(){
//     // console.log(e.target);
//         const smallNavBar=document.querySelector("#navButton");
//     smallNavBar.style.display="none";
// }

function handleSubmit(){
   const inputName=document.getElementById("name").value;
const email=document.getElementById("email").value;
const submitButton=document.querySelector("#sm");
    console.log(inputName);
    console.log(email);
    if((inputName==="")||(email==="")){
        const errorMessage=document.createElement("p");
        errorMessage.innerText="Name or Email can never be blank.";
        errorMessage.style.color="red";
        errorMessage.style.paddingLeft="30%";
         errorMessage.style.paddingRight="30%";
        submitButton.after(errorMessage);

   }
}