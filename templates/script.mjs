//import util from "../_files_/util.mjs"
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