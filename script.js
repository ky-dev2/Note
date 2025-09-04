const API_URL = "http://127.0.0.1:5000/notes"; // alamat backend Flask
const tampilkanCatatan = document.querySelector(".tampilkanCatatan");
const tombolTambah = document.querySelector(".tombolTambah button");

const popup = document.getElementById("popup");
const simpanBtn = document.getElementById("simpanBtn");
const hapusBtn = document.getElementById("hapusBtn");
const batalBtn = document.getElementById("batalBtn");
const judulInput = document.getElementById("judulInput");
const isiInput = document.getElementById("isiInput");
const popupTitle = document.getElementById("popupTitle");

let editMode = false;
let currentNote = null;

// ambil catatan dari backend
async function loadNotes() {
  const res = await fetch(API_URL);
  const notes = await res.json();
  tampilkanCatatan.innerHTML = "";
  notes.forEach(note => renderNote(note));
}

// render catatan ke layar
function renderNote(note) {
  const div = document.createElement("div");
  div.classList.add("menu");
  div.innerHTML = `<h3>${note.title}</h3><p>${note.content}</p>`;

  div.addEventListener("click", () => {
    editMode = true;
    currentNote = note;
    popupTitle.textContent = "Edit Catatan";
    judulInput.value = note.title;
    isiInput.value = note.content;
    hapusBtn.style.display = "inline-block";
    popup.style.display = "flex";
  });

  tampilkanCatatan.appendChild(div);
}

// tambah catatan
tombolTambah.addEventListener("click", () => {
  editMode = false;
  currentNote = null;
  popupTitle.textContent = "Tambah Catatan";
  judulInput.value = "";
  isiInput.value = "";
  hapusBtn.style.display = "none";
  popup.style.display = "flex";
});

// simpan (tambah/edit)
simpanBtn.addEventListener("click", async () => {
  const judul = judulInput.value.trim();
  const isi = isiInput.value.trim();

  if (!judul || !isi) {
    alert("Harap isi judul dan isi catatan!");
    return;
  }

  if (editMode && currentNote) {
    await fetch(`${API_URL}/${currentNote.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: judul, content: isi })
    });
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: judul, content: isi })
    });
  }

  popup.style.display = "none";
  loadNotes();
});

// hapus catatan
hapusBtn.addEventListener("click", async () => {
  if (currentNote) {
    await fetch(`${API_URL}/${currentNote.id}`, { method: "DELETE" });
    popup.style.display = "none";
    loadNotes();
  }
});

// batal
batalBtn.addEventListener("click", () => {
  popup.style.display = "none";
});

// load awal
loadNotes();

// HUMBERGER MENU
const hamburgerBtn = document.getElementById("hamburgerBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

hamburgerBtn.addEventListener("click", () => {
  dropdownMenu.classList.toggle("show");
});

// Klik di luar dropdown untuk menutup
document.addEventListener("click", (e) => {
  if (!hamburgerBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
    dropdownMenu.classList.remove("show");
  }
});