function beliWA(namaProduk) {
  let pesan = "Halo, saya mau beli " + namaProduk;
  let nomor = "6282184677951"; // nomor WA toko
  window.location.href =
    "https://wa.me/" + nomor + "?text=" + encodeURIComponent(pesan);
}