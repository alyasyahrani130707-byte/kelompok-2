const title = document.getElementById("title");
const content = document.getElementById("content");
const saveBtn = document.getElementById("saveBtn");
const notesContainer = document.getElementById("notesContainer");
const search = document.getElementById("search");
const toast = document.getElementById("toast");
const darkModeBtn = document.getElementById("darkModeBtn");

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = -1;

// SIMPAN KE LOCAL STORAGE
function saveLocal() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// TAMPILKAN TOAST
function showToast(message) {
    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}

// TAMPILKAN CATATAN
function displayNotes(data = notes) {

    notesContainer.innerHTML = "";

    if (data.length === 0) {
        notesContainer.innerHTML = `
        <h3 style="text-align:center;width:100%;">
            Belum ada catatan.
        </h3>`;
        return;
    }

    data.forEach((note, index) => {

        notesContainer.innerHTML += `
        <div class="note">

            <h2>${note.title}</h2>

            <p>${note.content}</p>

            <small>${note.date}</small>

            <div class="actions">

                <button class="edit"
                    onclick="editNote(${index})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button class="delete"
                    onclick="deleteNote(${index})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        </div>
        `;
    });

}

// SIMPAN CATATAN
saveBtn.addEventListener("click", () => {

    const judul = title.value.trim();
    const isi = content.value.trim();

    if (judul === "" || isi === "") {

        alert("Judul dan isi catatan tidak boleh kosong!");

        return;
    }

    const tanggal = new Date().toLocaleString("id-ID");

    if (editIndex === -1) {

        notes.push({

            title: judul,
            content: isi,
            date: tanggal

        });

        showToast("Catatan berhasil ditambahkan!");

    } else {

        notes[editIndex] = {

            title: judul,
            content: isi,
            date: tanggal

        };

        editIndex = -1;

        saveBtn.innerHTML = `
        <i class="fa-solid fa-floppy-disk"></i>
        Simpan Catatan`;

        showToast("Catatan berhasil diperbarui!");

    }

    saveLocal();

    displayNotes();

    title.value = "";
    content.value = "";

});

// HAPUS CATATAN
function deleteNote(index) {

    if (confirm("Yakin ingin menghapus catatan ini?")) {

        notes.splice(index, 1);

        saveLocal();

        displayNotes();

        showToast("Catatan berhasil dihapus!");

    }

}

// EDIT CATATAN
function editNote(index) {

    title.value = notes[index].title;

    content.value = notes[index].content;

    editIndex = index;

    saveBtn.innerHTML = `
    <i class="fa-solid fa-pen"></i>
    Update Catatan`;

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

}

// PENCARIAN
search.addEventListener("keyup", () => {

    const keyword = search.value.toLowerCase();

    const hasil = notes.filter(note =>

        note.title.toLowerCase().includes(keyword) ||
        note.content.toLowerCase().includes(keyword)

    );

    displayNotes(hasil);

});

// DARK MODE
if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    darkModeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

}

darkModeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        darkModeBtn.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        darkModeBtn.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// TAMPILKAN SAAT PERTAMA
displayNotes();