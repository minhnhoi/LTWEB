function KiemTra() {
    const noiDung = document.getElementById('NoiDung');
    const soKyTu = document.getElementById('SoKyTu');
    
    if (noiDung.value.length > 200) {
        alert("Bạn đã gõ quá số ký tự cho phép!");
    }
    soKyTu.value = noiDung.value.length;
}
