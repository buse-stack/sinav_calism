
console.log(urunler[0].gorsel_yolu);
const urun = [
    { id: 1, ad: "Kahve", stok: 50, kategori: "İçecek", gorsel_yolu: "img/kahve.jpg" },
    { id: 2, ad: "Tost", stok: 2, kategori: "Yiyecek", gorsel_yolu: "img/tost.jpg" },
    { id: 3, ad: "Çay", stok: 100, kategori: "İçecek", gorsel_yolu: "img/cay.jpg" },
    { id: 4, ad: "Limonata", stok: 3, kategori: "İçecek", gorsel_yolu: "img/limonata.jpg" },
    { id: 5, ad: "Pasta", stok: 15, kategori: "Tatlı", gorsel_yolu: "img/pasta.jpg" }
];

const tabloGövdesi = document.getElementById("tabloGövdesi");
const aramaInput = document.getElementById("aramaInput");

function tabloyuCiz(liste) {
    tabloGövdesi.innerHTML = ""; // Tabloyu temizle

    liste.forEach(urun => {
        const satir = document.createElement("tr");
        
        if (urun.stok <= 3) {
            satir.className = "stok-dusuk";
        } else {
            satir.className = "stok-normal";
        }

        satir.innerHTML = `
            <td><img src="${urun.gorsel_yolu}" alt="${urun.ad}" width="50" height="50"></td>
            <td>${urun.ad}</td>
            <td>${urun.kategori}</td>
            <td>${urun.stok}</td>
        `;
        tabloGövdesi.appendChild(satir);
    });
}
aramaInput.addEventListener("input", (e) => {
    const arananMetin = e.target.value.toLowerCase();
    
    const filtrelenmişÜrünler = urunler.filter(urun => 
        urun.ad.toLowerCase().includes(arananMetin)
    );
    
    tabloyuCiz(filtrelenmişÜrünler);

    function tabloyuCiz(liste) {
    tabloGövdesi.innerHTML = ""; 

    liste.forEach(urun => {
        // HATAN BURADA: Aşağıdaki satırı mutlaka eklemelisin
        const satir = document.createElement("tr");
        
        // Stok rengini belirleme
        satir.className = urun.stok <= 3 ? "stok-dusuk" : "stok-normal";
function tabloyuCiz(liste) {
    tabloGövdesi.innerHTML = ""; 
    liste.forEach(urun => {
        const satir = document.createElement("tr"); // Bu satır eksikse tablo boş kalır!
        
        satir.innerHTML = `
            <td><img src="${urun.gorsel_yolu}" width="50" height="50"></td>
            <td>${urun.ad}</td>
            <td>${urun.kategori}</td>
            <td>${urun.stok}</td>
        `;
        tabloGövdesi.appendChild(satir);
    });
}
    });
}
}
    
);

tabloyuCiz(urunler);





// Form elemanlarını seçelim
const urunFormu = document.getElementById("urunFormu");
const yeniAdInput = document.getElementById("yeniAd");
const yeniStokInput = document.getElementById("yeniStok");
const yeniKategoriInput = document.getElementById("yeniKategori");

// Form gönderildiğinde (Ekle butonuna basıldığında) çalışacak olay
urunFormu.addEventListener("submit", (e) => {
    e.preventDefault(); // Sayfanın yenilenmesini engeller

    // Yeni ürün objesini oluştur (Görsel için varsayılan bir yol atıyoruz)
    const yeniUrun = {
        id: urunler.length + 1,
        ad: yeniAdInput.value,
        stok: parseInt(yeniStokInput.value),
        kategori: yeniKategoriInput.value,
        gorsel_yolu: "img/varsayilan.jpg" // Görselin yoksa varsayılan bir yol
    };

    // Dizinin başına veya sonuna ekle
    urunler.push(yeniUrun);

    // Tabloyu güncel listeyle tekrar çiz
    tabloyuCiz(urunler);

    // Formu temizle
    urunFormu.reset();
});