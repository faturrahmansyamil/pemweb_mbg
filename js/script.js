// ===== DATA MENU =====
const menuSehat = [
    { nama: "ikan bandeng", kategori: "tinggi protein", deskripsi: "Ikan bandeng.", kalori: "148 kalori", gambar: "https://img-global.cpcdn.com/recipes/6b12c7f8f9a5132a/680x781cq80/bekal-suami-simple-sederhana-capcay-tahu-tempe-ikan-goreng-foto-resep-utama.jpg" },
    { nama: "Sop Sayur", kategori: "diet", deskripsi: "Sayuran hangat rendah kalori.", kalori: "90 kalori", gambar: "https://i0.wp.com/www.rukita.co/stories/wp-content/uploads/2023/06/YouTube-Mona-Rendra.webp" },
    { nama: "Kentang Rebus", kategori: "rendah lemak", deskripsi: "Kentang kukus sehat.", kalori: "110 kalori", gambar: "https://tribratanews.polri.go.id/web/image/blog.post/72506/image" },
    { nama: "Tahu Kukus", kategori: "diet", deskripsi: "Tahu lembut kukus.", kalori: "80 kalori", gambar: "https://assets.promediateknologi.id/crop/61x20:713x443/750x500/webp/photo/p1/587/2023/09/15/tahu-kukus.jpg" }
];

// ===== ELEMENT =====
const menuList = document.getElementById("menuList");
const searchBar = document.getElementById("searchBar");
const filterSelect = document.getElementById("filterSelect");
const modal = document.getElementById("detailModal");
const modalContent = document.getElementById("modalContent");

// ===== TAMPILKAN MENU =====
function tampilkanMenu() {
    if (!menuList) return;

    menuList.innerHTML = "";
    const searchText = searchBar?.value.toLowerCase() || "";
    const filter = filterSelect?.value || "all";

    const filteredMenu = menuSehat.filter(menu => {
        const sesuaiCari = menu.nama.toLowerCase().includes(searchText);
        const sesuaiFilter = filter === "all" || menu.kategori === filter;
        return sesuaiCari && sesuaiFilter;
    });

    filteredMenu.forEach(menu => {
        const card = document.createElement("div");
        card.className = "menu-card";
        card.innerHTML = `
            <img src="${menu.gambar}">
            <div class="menu-info">
                <h3>${menu.nama}</h3>
                <p>${menu.deskripsi}</p>
            </div>
        `;
        card.onclick = () => bukaDetail(menu);
        menuList.appendChild(card);
    });
}

if (menuList) tampilkanMenu();
if (searchBar) searchBar.oninput = tampilkanMenu;
if (filterSelect) filterSelect.onchange = tampilkanMenu;

// ===== MODAL =====
function bukaDetail(menu) {
    modalContent.innerHTML = `
        <h2>${menu.nama}</h2>
        <img src="${menu.gambar}">
        <p>${menu.deskripsi}</p>
        <p><strong>Kalori:</strong> ${menu.kalori}</p>
        <button class="close-btn" onclick="tutupDetail()">Tutup</button>
    `;
    modal.style.display = "flex";
}

function tutupDetail() {
    modal.style.display = "none";
}

// ===== VALIDASI FORM KONTAK =====
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", function(e) {
        const nama = form.querySelector("input[type='text']");
        const email = form.querySelector("input[type='email']");
        const pesan = form.querySelector("textarea");

        if (!nama.value || !email.value || !pesan.value) {
            alert("Semua field wajib diisi");
            e.preventDefault();
        }
    });
}