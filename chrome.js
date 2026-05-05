// function savelead(){
//     console.log("Save function called");
// }

let myLeads = []
const searchEl = document.getElementById("search-el")
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("save-btn")
const tabBtn = document.getElementById("tab-btn")
const deleteBtn = document.getElementById("delete-btn")
const ulEl = document.getElementById("ul-el")

let leadsFromLocalStorage = JSON.parse(localStorage.getItem("myLeads"))

// Clear if legacy format (array of strings)
if (leadsFromLocalStorage && leadsFromLocalStorage.length > 0 && typeof leadsFromLocalStorage[0] === 'string') {
    localStorage.clear();
    leadsFromLocalStorage = null;
}

if (leadsFromLocalStorage) {
    myLeads = leadsFromLocalStorage
    renderLeads()
}

searchEl.addEventListener("input", function() {
    renderLeads(searchEl.value)
})

inputBtn.addEventListener("click", function () {
    if (inputEl.value) {
        myLeads.push({
            url: inputEl.value,
            pinned: false
        })
        inputEl.value = ""//clear the input field after saving the lead
        localStorage.setItem("myLeads", JSON.stringify(myLeads))//save the leads to local storage
        renderLeads(searchEl.value)
    }
})

tabBtn.addEventListener("click", function() {
    chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
        myLeads.push({
            url: tabs[0].url,
            pinned: false
        })
        localStorage.setItem("myLeads", JSON.stringify(myLeads))
        renderLeads(searchEl.value)
    })
})

deleteBtn.addEventListener("click", function() {
    localStorage.clear()
    myLeads = []
    renderLeads()
})

ulEl.addEventListener("click", function(e) {
    const action = e.target.getAttribute("data-action");
    const index = parseInt(e.target.getAttribute("data-index"), 10);
    
    if (action === "delete") {
        myLeads.splice(index, 1);
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        renderLeads(searchEl.value);
    } else if (action === "pin") {
        myLeads[index].pinned = !myLeads[index].pinned;
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        renderLeads(searchEl.value);
    }
});

function renderLeads(filterText = "") {
    let listItems = ""
    
    // Map with original index, filter, then sort so pinned are at the top
    let displayLeads = myLeads
        .map((lead, index) => ({ ...lead, originalIndex: index }))
        .filter(lead => filterText === "" || lead.url.toLowerCase().includes(filterText.toLowerCase()))
        .sort((a, b) => (b.pinned === a.pinned ? 0 : b.pinned ? 1 : -1));

    for (let i = 0; i < displayLeads.length; i++) {
        let lead = displayLeads[i]
        let idx = lead.originalIndex
        listItems +=
            `<li class="${lead.pinned ? 'pinned' : ''}">
                <button data-action="pin" data-index="${idx}" class="action-btn pin-btn" title="Pin note">
                    ${lead.pinned ? '⭐' : '☆'}
                </button>
                <a target='_blank' href='${lead.url}' style="flex-grow: 1;">
                     ${lead.url}
                </a>
                <button data-action="delete" data-index="${idx}" class="action-btn delete-action-btn" title="Delete note">
                    ✕
                </button>
            </li>`
    }
    ulEl.innerHTML = listItems
}




// const recipient = "James"
// const email ="Hey"+ recipient +"How is it going"
// const email =`Hey ${recipient} How is it going`


