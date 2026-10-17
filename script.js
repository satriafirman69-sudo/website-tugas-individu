// ==========================================
// TUGAS INDIVIDU 2
// DOM DAN WEBSITE INTERAKTIF
// ==========================================


// ==========================================
// 1. ARRAY OF OBJECT
// ==========================================

let dataNilai = [
    {
        no: 1,
        mataKuliah: "Pengembang Berbasis Web",
        nilai: "A",
        bobot: 4.00
    },
    {
        no: 2,
        mataKuliah: "Manajemen Keamanan Siber",
        nilai: "B+",
        bobot: 3.50
    },
    {
        no: 3,
        mataKuliah: "Sistem Enterprise",
        nilai: "A-",
        bobot: 3.75
    },
    {
        no: 4,
        mataKuliah: "Manajemen Sistem Informasi",
        nilai: "B",
        bobot: 3.00
    }
];


// ==========================================
// 2. OBJECT BOBOT NILAI
// ==========================================

const bobotNilai = {
    "A": 4.00,
    "A-": 3.75,
    "B+": 3.50,
    "B": 3.00,
    "B-": 2.75,
    "C+": 2.50,
    "C": 2.00,
    "D": 1.00,
    "E": 0.00
};


// ==========================================
// 3. MENGAMBIL ELEMEN HTML
// ==========================================

const tbodyNilai = document.getElementById("data-nilai");

const inputCari = document.getElementById("cari-nilai");

const tombolTabel = document.getElementById("tombol-tabel");

const containerTabel = document.getElementById("container-tabel");

const formNilai = document.getElementById("form-nilai");

const inputNama = document.getElementById("nama-mk");

const inputNilai = document.getElementById("nilai-mk");

const pesanForm = document.getElementById("pesan-form");

const rataRata = document.getElementById("rata-rata");

const tombolProfil = document.getElementById("tombol-profil");

const detailProfil = document.getElementById("detail-profil");


// ==========================================
// 4. FUNCTION MENGHITUNG RATA-RATA
// ==========================================

function hitungRataRata() {

    if (dataNilai.length === 0) {
        return 0;
    }

    const total = dataNilai.reduce(function(jumlah, data) {

        return jumlah + data.bobot;

    }, 0);

    return total / dataNilai.length;
}


// ==========================================
// 5. MENAMPILKAN RATA-RATA
// ==========================================

function tampilkanRataRata() {

    const hasil = hitungRataRata();

    rataRata.textContent = hasil.toFixed(2);

}


// ==========================================
// 6. FUNCTION MENAMPILKAN DATA DENGAN DOM
// ==========================================

function tampilkanData(data) {

    // Menghapus isi tabel sebelumnya
    tbodyNilai.replaceChildren();

    // Jika data kosong
    if (data.length === 0) {

        const baris = document.createElement("tr");

        const kolom = document.createElement("td");

        kolom.colSpan = 4;

        kolom.textContent = "Data tidak ditemukan.";

        kolom.classList.add("text-center");

        baris.appendChild(kolom);

        tbodyNilai.appendChild(baris);

        return;
    }

    // Menampilkan data array ke tabel
    data.forEach(function(item, index) {

        // Membuat baris tabel
        const baris = document.createElement("tr");

        // Membuat kolom nomor
        const kolomNo = document.createElement("td");

        kolomNo.textContent = index + 1;

        // Membuat kolom mata kuliah
        const kolomNama = document.createElement("td");

        kolomNama.textContent = item.mataKuliah;

        // Membuat kolom nilai
        const kolomNilai = document.createElement("td");

        kolomNilai.textContent = item.nilai;

        // Membuat kolom aksi
        const kolomAksi = document.createElement("td");

        // Membuat tombol hapus
        const tombolHapus = document.createElement("button");

        tombolHapus.textContent = "Hapus";

        tombolHapus.type = "button";

        tombolHapus.classList.add(
            "btn",
            "btn-danger",
            "btn-sm"
        );

        // Event tombol hapus
        tombolHapus.addEventListener("click", function() {

            hapusData(item.no);

        });

        // Memasukkan tombol ke kolom
        kolomAksi.appendChild(tombolHapus);

        // Memasukkan semua kolom ke baris
        baris.appendChild(kolomNo);

        baris.appendChild(kolomNama);

        baris.appendChild(kolomNilai);

        baris.appendChild(kolomAksi);

        // Memasukkan baris ke tabel
        tbodyNilai.appendChild(baris);

    });

}


// ==========================================
// 7. FUNCTION FILTER DATA
// ==========================================

function filterData(kataKunci) {

    const kata = kataKunci.toLowerCase().trim();

    return dataNilai.filter(function(item) {

        return (
            item.mataKuliah.toLowerCase().includes(kata) ||
            item.nilai.toLowerCase().includes(kata)
        );

    });

}


// ==========================================
// 8. INTERAKSI PERTAMA
// PENCARIAN MATA KULIAH
// ==========================================

inputCari.addEventListener("input", function() {

    const kataKunci = inputCari.value;

    const hasilPencarian = filterData(kataKunci);

    tampilkanData(hasilPencarian);

});


// ==========================================
// 9. INTERAKSI KEDUA
// TAMPILKAN / SEMBUNYIKAN TABEL
// ==========================================

tombolTabel.addEventListener("click", function() {

    containerTabel.classList.toggle("d-none");

    const tersembunyi = containerTabel.classList.contains("d-none");

    if (tersembunyi) {

        tombolTabel.textContent = "Tampilkan Tabel Nilai";

    } else {

        tombolTabel.textContent = "Sembunyikan Tabel Nilai";

    }

});


// ==========================================
// 10. FUNCTION MENAMPILKAN PESAN FORM
// ==========================================

function tampilkanPesan(pesan, berhasil) {

    pesanForm.textContent = pesan;

    pesanForm.classList.remove(
        "text-success",
        "text-danger"
    );

    if (berhasil) {

        pesanForm.classList.add("text-success");

    } else {

        pesanForm.classList.add("text-danger");

    }

}


// ==========================================
// 11. INTERAKSI KETIGA
// FORM TAMBAH MATA KULIAH
// ==========================================

formNilai.addEventListener("submit", function(event) {

    // Mencegah halaman reload
    event.preventDefault();

    const nama = inputNama.value.trim();

    const nilai = inputNilai.value;

    // Menghapus indikator error sebelumnya
    inputNama.classList.remove("is-invalid");

    inputNilai.classList.remove("is-invalid");


    // VALIDASI NAMA
    if (nama.length < 3) {

        inputNama.classList.add("is-invalid");

        tampilkanPesan(
            "Nama mata kuliah minimal 3 karakter.",
            false
        );

        inputNama.focus();

        return;
    }


    // VALIDASI NILAI
    if (!Object.prototype.hasOwnProperty.call(bobotNilai, nilai)) {

        inputNilai.classList.add("is-invalid");

        tampilkanPesan(
            "Silakan pilih nilai mata kuliah.",
            false
        );

        inputNilai.focus();

        return;
    }


    // VALIDASI DATA DUPLIKAT
    const sudahAda = dataNilai.some(function(item) {

        return item.mataKuliah.toLowerCase() === nama.toLowerCase();

    });

    if (sudahAda) {

        inputNama.classList.add("is-invalid");

        tampilkanPesan(
            "Mata kuliah sudah terdaftar.",
            false
        );

        inputNama.focus();

        return;
    }


    // MEMBUAT OBJECT BARU
    const nomorBaru = dataNilai.reduce(function(terbesar, item) {

        return Math.max(terbesar, item.no);

    }, 0) + 1;

    const dataBaru = {

        no: nomorBaru,

        mataKuliah: nama,

        nilai: nilai,

        bobot: bobotNilai[nilai]

    };


    // MEMASUKKAN DATA KE ARRAY
    dataNilai.push(dataBaru);


    // MEMPERBARUI TABEL
    inputCari.value = "";

    tampilkanData(dataNilai);


    // MEMPERBARUI RATA-RATA
    tampilkanRataRata();


    // RESET FORM
    formNilai.reset();


    // PESAN BERHASIL
    tampilkanPesan(
        "Data mata kuliah berhasil ditambahkan!",
        true
    );


    // MENAMPILKAN HASIL DI CONSOLE
    console.log("Data baru:", dataBaru);

    console.table(dataNilai);

});


// ==========================================
// 12. INTERAKSI KEEMPAT
// HAPUS DATA MATA KULIAH
// ==========================================

function hapusData(nomor) {

    // Mencari data berdasarkan nomor
    const dataDihapus = dataNilai.find(function(item) {

        return item.no === nomor;

    });

    if (!dataDihapus) {
        return;
    }

    // Konfirmasi penghapusan
    const konfirmasi = confirm(
        "Apakah Anda yakin ingin menghapus " +
        dataDihapus.mataKuliah + "?"
    );

    if (!konfirmasi) {
        return;
    }

    // Menghapus data dari array
    dataNilai = dataNilai.filter(function(item) {

        return item.no !== nomor;

    });

    // Memperbarui tabel sesuai pencarian aktif
    tampilkanData(filterData(inputCari.value));

    // Memperbarui rata-rata
    tampilkanRataRata();

    // Menampilkan pesan
    tampilkanPesan(
        "Data mata kuliah berhasil dihapus.",
        true
    );

    console.log("Data dihapus:", dataDihapus);

}


// ==========================================
// 13. INTERAKSI KELIMA
// TAMPILKAN DETAIL PROFIL
// ==========================================

tombolProfil.addEventListener("click", function() {

    detailProfil.classList.toggle("d-none");

    const tersembunyi = detailProfil.classList.contains("d-none");

    if (tersembunyi) {

        tombolProfil.textContent = "Lihat Detail Profil";

    } else {

        tombolProfil.textContent = "Sembunyikan Detail Profil";

    }

});


// ==========================================
// 14. DATA IP SEMESTER DAN IPK
// ==========================================

const dataIPK = [
    {
        semester: 1,
        ipSemester: 3.75,
        ipkKumulatif: 3.65
    },
    {
        semester: 2,
        ipSemester: 3.60,
        ipkKumulatif: 3.50
    }
];


// ==========================================
// 15. MENAMPILKAN DATA DI CONSOLE
// ==========================================

console.log("=== DATA NILAI MAHASISWA ===");

console.table(dataNilai);

console.log(
    "Rata-rata bobot nilai:",
    hitungRataRata().toFixed(2)
);

console.log("=== DATA IP SEMESTER DAN IPK ===");

console.table(dataIPK);


// ==========================================
// 16. MENAMPILKAN DATA SAAT WEBSITE DIBUKA
// ==========================================

tampilkanData(dataNilai);

tampilkanRataRata();

console.log("Website berhasil dijalankan!");