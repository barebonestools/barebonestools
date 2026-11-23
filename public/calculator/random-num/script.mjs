import util from "../../_files_/util.mjs"
const result = document.getElementById("result")
const copyButton = document.getElementById("capy")
const mainButton = document.getElementById("main-button")
const helpOpener = document.getElementById("help-dialog-opener")
const helpDialog= document.getElementById("help-dialog")
helpOpener.addEventListener("click",(event)=>{
    event.preventDefault()
    helpDialog.showModal()
})
const helpOpenerWithFeedback = document.getElementById("help-dialog-opener-with-contact")
const contactHeading = document.getElementById("contact-heading")
helpOpenerWithFeedback.addEventListener("click",(event)=>{
    event.preventDefault()
    helpDialog.showModal()
    contactHeading.scrollIntoView()
})
copyButton.addEventListener("click",copyToClipboard)
document.getElementById("main-button").addEventListener("click",clickButt)
let keydowntime
let realpress=false
window.addEventListener("keyup",(e)=>{
    if(realpress){
        function removeToggleOffClass(){
            mainButton.classList.remove("toggle-off")
        }
        if (keydowntime==undefined) {
            return
        }else{
            if(e.timeStamp-keydowntime>400){
                removeToggleOffClass()
            }else{
                setTimeout(removeToggleOffClass,400-(e.timeStamp-keydowntime))
            }
        }
    }
})
window.addEventListener("keydown",(e)=>{
    const act = document.activeElement
        if(e.key==="Enter"&&act.tagName!=="A"&&act.tagName!=="BUTTON"){
        if (e.repeat) {
        e.preventDefault();
        return;
        }
        keydowntime = e.timeStamp
        realpress=true
        clickButt()
        mainButton.classList.add("toggle-off")
    }
})

let thingy
function clickButt(){
    const minimum = Number(document.getElementById("minimum").value)
    const maximum = Number(document.getElementById("maximum").value)
    const repeats = Number(document.getElementById("numbers").value)
    result.classList.add("show")
    if (minimum>maximum||repeats<=0||minimum===""||maximum==="") {
        result.innerText="Invalid inputs!"
    }
    else{
    thingy = (util.advRand(minimum,maximum,repeats)).join(", ")
    console.log(thingy)
    result.innerText=thingy
    }
    copyButton.innerText = "Copy to clipboard"
}
function copyToClipboard(){
    let copied
    if (thingy===undefined||thingy==="") {
        copyButton.innerText = "Nothing to copy!"
        copied = false
    }
    else{
        //navigator.clipboard.writeText(thingy)
        console.log(thingy)
        copyButton.innerText = "Copied!"
        //copyButton.classList.remove("toggle-on")
        copied = true
    }
    copyButton.classList.add("toggle-off")
    setTimeout(()=>{
        if(copied){
            copyButton.innerText = "Copy again"
        }else{
            copyButton.innerText = "Copy to clipboard"
        }
        copyButton.classList.add("fade")
        copyButton.classList.remove("toggle-off")
        setTimeout(()=>{
            copyButton.classList.remove("fade")
        },1100)
    },1500)
}
