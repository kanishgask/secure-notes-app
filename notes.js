function saveNote() {
    let note = document.getElementById("note").value;
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));

    displayNotes();
}

function displayNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let list = document.getElementById("notesList");

    list.innerHTML = "";
    notes.forEach(n => {
        let li = document.createElement("li");
        li.innerText = n;
        list.appendChild(li);
    });
}

displayNotes();
