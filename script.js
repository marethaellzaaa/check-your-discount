function cekDiskon() {

    let hargaText =
        document.getElementById("harga").value;

    let diskon =
        Number(document.getElementById("diskon").value);

    let harga =
        Number(hargaText.replace(/\D/g, ""));

    if (harga <= 0 || diskon < 0 || diskon > 100) {

        alert("Masukkan data yang valid yaa 🎀");

        return;
    }

    let hemat =
        harga * (diskon / 100);

    let hargaAkhir =
        harga - hemat;

    document.getElementById("resultArea").style.display = "block";

    document.getElementById("hasil").innerHTML =
        "💸 Harga Akhir<br>Rp " +
        Math.round(hargaAkhir).toLocaleString("id-ID");

    document.getElementById("hemat").innerHTML =
        "🎀 Kamu Hemat<br>Rp " +
        Math.round(hemat).toLocaleString("id-ID");

    if (diskon < 20) {

        document.getElementById("status").innerHTML =
            "🙂 Lumayan";
    }

    else if (diskon < 50) {

        document.getElementById("status").innerHTML =
            "✨ Worth It!";
    }

    else {

        document.getElementById("status").innerHTML =
            "🛍️ GASSS CHECKOUT!";
    }
}