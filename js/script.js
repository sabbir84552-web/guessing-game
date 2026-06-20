// first screen 
let stsdivid  = document.getElementById("stsdivid")
let stsinputid = document.getElementById("stsinputid")
let stsainputid = document.getElementById("stsainputid")
let stscreenbid = document.getElementById("stscreenbid")
let stsperaid = document.getElementById("stsperaid")
//  second screen
let secsdivid = document.getElementById("secsdivid")
let secshead = document.getElementById("secshead")
let secsinputid = document.getElementById("secsinputid")
let secsbid = document.getElementById("secsbid")
let secsperaid = document.getElementById("secsperaid")
// third screen 
let thirsdivid = document.getElementById("thirsdivid")
let thirshead = document.getElementById("thirshead")
let thirsinputid = document.getElementById("thirsinputid")
let thirsbid = document.getElementById("thirsbid")
let thirsperaid = document.getElementById("thirsperaid")
// game variable
let firstpName = "";
let secondpName="";
let targetNumber="";


stscreenbid.addEventListener("click",()=>{
    if (stsinputid.value === "" || stsainputid.value ==="") {
        stsperaid.removeAttribute("hidden")
    }
    else{
        firstpName=stsinputid.value;
        secondpName=stsainputid.value;
        secshead.innerText=`:${firstpName}`
        stsperaid.setAttribute("hidden",true)
        stsdivid.setAttribute("hidden",true)
        secsdivid.removeAttribute("hidden")
    }
})

secsbid.addEventListener("click",()=>{
    if (secsinputid.value === "" || secsinputid.value.length !==4) {
        secsperaid.removeAttribute("hidden")
    }
    else{
        // firstpName=stsinputid.value;
        // secondpName=stsainputid.value;
        targetNumber=secsinputid.value;
        thirshead.innerText=`:${secondpName}`
        secsperaid.setAttribute("hidden",true)
        secsdivid.setAttribute("hidden",true)
        thirsdivid.removeAttribute("hidden")
    }
})
thirsbid.addEventListener("click",()=>{
    if (thirsinputid.value === "" || thirsinputid.value.length !==4) {
        thirsperaid.removeAttribute("hidden")
    }
    else{
        thirsperaid.setAttribute("hidden",true)
        if (thirsinputid.value===targetNumber) {
            alert(`won the player of ${secondpName}`)
            thirsinputid.value=""
        }
        else{
            alert(`win the player of ${secondpName}`)
            thirsinputid.value=""
        }
    }
})