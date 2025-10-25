const KUNCI_STORAGE = 'DATA_RAK_BUKU';
const ACARA_RENDER = 'acara-render-rak-buku'; 
let daftarBuku = [];

// Storage Utilitas
function apakahStorageTersedia() { return typeof (Storage) !== 'undefined'; }
function simpanData() { if (apakahStorageTersedia()) localStorage.setItem(KUNCI_STORAGE, JSON.stringify(daftarBuku)); }
function muatDataDariStorage() {
    if (apakahStorageTersedia()) {
        const dataTersimpan = localStorage.getItem(KUNCI_STORAGE);
        daftarBuku = dataTersimpan ? JSON.parse(dataTersimpan) : []; 
        document.dispatchEvent(new Event(ACARA_RENDER));
    }
}

// Tambah, Hapus, Pindah Buku
function tambahBuku() {
    const bukuBaru = {
        id: +new Date(),
        judul: document.getElementById('inputBookTitle').value,
        penulis: document.getElementById('inputBookAuthor').value,
        tahun: parseInt(document.getElementById('inputBookYear').value),
        apakahSelesai: document.getElementById('inputBookIsComplete').checked, 
    };
    daftarBuku.push(bukuBaru);
    simpanData();
    document.dispatchEvent(new Event(ACARA_RENDER));
}

function hapusBuku(idBuku) {
    if (confirm("Yakin hapus?")) {
        const index = daftarBuku.findIndex(buku => buku.id === idBuku);
        if (index !== -1) {
            daftarBuku.splice(index, 1);
            simpanData();
            document.dispatchEvent(new Event(ACARA_RENDER));
        }
    }
}

function pindahRakBuku(idBuku) {
    const targetBuku = daftarBuku.find(buku => buku.id === idBuku);
    if (targetBuku) {
        targetBuku.apakahSelesai = !targetBuku.apakahSelesai; 
        simpanData();
        document.dispatchEvent(new Event(ACARA_RENDER));
    }
}

// Buat Elemen DOM
function buatElemenBuku(buku) {
    const { id, judul, penulis, tahun, apakahSelesai } = buku;
    const infoBuku = document.createElement('div');
    infoBuku.innerHTML = `<h3>${judul}</h3><p>${penulis} (${tahun})</p>`;

    const tombolPindah = document.createElement('button');
    tombolPindah.classList.add('move_button');
    tombolPindah.innerText = apakahSelesai ? 'Belum Selesai' : 'Selesai Dibaca';
    tombolPindah.addEventListener('click', () => pindahRakBuku(id));

    const tombolHapus = document.createElement('button');
    tombolHapus.classList.add('delete_button');
    tombolHapus.innerText = 'Hapus';
    tombolHapus.addEventListener('click', () => hapusBuku(id));

    const kontainerAksi = document.createElement('div');
    kontainerAksi.classList.add('action');
    kontainerAksi.append(tombolPindah, tombolHapus);

    const kontainerArtikel = document.createElement('article');
    kontainerArtikel.classList.add('book_item');
    kontainerArtikel.append(infoBuku, kontainerAksi);
    
    return kontainerArtikel;
}

// Render Rak Buku (Kriteria 2)
function renderRakBuku() {
    const rakBelumSelesai = document.getElementById('incompleteBookshelfList');
    const rakSelesai = document.getElementById('completeBookshelfList');
    
    rakBelumSelesai.innerHTML = '';
    rakSelesai.innerHTML = '';

    for (const buku of daftarBuku) {
        const elemenBuku = buatElemenBuku(buku);
        if (buku.apakahSelesai) {
            rakSelesai.append(elemenBuku);
        } else {
            rakBelumSelesai.append(elemenBuku);
        }
    }
}

// Inisialisasi Event Listener
document.addEventListener('DOMContentLoaded', function () {
    muatDataDariStorage();
    document.getElementById('inputBook').addEventListener('submit', function (event) {
        event.preventDefault();
        tambahBuku();
        event.target.reset();
    });
    
    document.getElementById('inputBookIsComplete').addEventListener('change', function() {
        const teksTombol = this.checked ? '(Selesai Dibaca)' : '(Belum Selesai)';
        document.querySelector('#bookSubmit span').innerText = teksTombol;
    });
});

document.addEventListener(ACARA_RENDER, () => {
    renderRakBuku();
});