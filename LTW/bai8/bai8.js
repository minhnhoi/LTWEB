// bai8.js
// Sử dụng đối tượng Date để tính tuổi

function tinhTuoi() {
    var d = new Date();
    var namHienTai = d.getFullYear();
    var namSinh = prompt("Bạn sinh năm bao nhiêu?", "");
    if (namSinh !== null && namSinh !== "") {
        var tuoi = namHienTai - parseInt(namSinh, 10);
        alert("Tuổi của bạn bây giờ là: " + tuoi);
    }
}

// gán sự kiện cho nút
window.addEventListener('DOMContentLoaded', function() {
    var btn = document.getElementById('btnCalc');
    if (btn) btn.addEventListener('click', tinhTuoi);
});