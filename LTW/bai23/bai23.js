function tinhTien(){

    var soLuong = document.getElementById("SoLuong").value;
    var donGia = document.getElementById("DonGia").value;

    if(soLuong === "" || donGia === ""){
        document.getElementById("ThanhTien").value = "";
    }
    else{
        document.getElementById("ThanhTien").value = soLuong * donGia;
    }

}