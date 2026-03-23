function TinhTong() {

    var so1 = parseFloat(document.getElementById("SoHang1").value);
    var so2 = parseFloat(document.getElementById("SoHang2").value);

    var tong = so1 + so2;

    document.getElementById("KetQua").value = tong;

}