
let myleads = []
const inputbtn = document.getElementById("input-btn")
const inputEl = document.getElementById("input-el")
const unEL = document.getElementById("ul-el")
const deletebtn = document.getElementById("delete-btn")
const savetabbtn = document.getElementById("tab-btn")

const leadsfromlocalstorage = JSON.parse(localStorage.getItem("myleads"))
console.log(leadsfromlocalstorage)

if (leadsfromlocalstorage){
    myleads = leadsfromlocalstorage
    render(myleads)
}
//save link tabs in the storage

savetabbtn.addEventListener("click", function(){
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs){
        myleads.push(tabs[0].url)
        localStorage.setItem("myleads", JSON.stringify(myleads))
        render(myleads)

    })
    // console.log(tabs[0].URL)
    
})

function render(leads){
    let listitems = ""
    for (let i = 0; i < leads.length; i++){
    // console.log(myleads[i])
    // listitems += "<li><a target= '_blank' href='" + myleads[i] + "'>" + myleads[i] + "</a></li>"
    listitems += 
    `<li>
    <a target= '_blank' href='${leads[i]}'>
    ${leads[i]}
    </a>
    </li>`
}
unEL.innerHTML = listitems
}

// delete btn, double click to delete the leads
deletebtn.addEventListener("dblclick", function(){
    console.log("btn clicked")
    localStorage.clear()
    myleads = []
    render(myleads)
})

inputbtn.addEventListener("click", function(){
    // let inputvalue = inputEl.value
    myleads.push(inputEl.value)
    console.log(myleads)
    inputEl.value = ""
    localStorage.setItem("myleads", JSON.stringify(myleads))
    render(myleads)
    console.log(localStorage.getItem("myleads"))

})


