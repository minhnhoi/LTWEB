function CapNhat() {
    document.title = document.myForm.TieuDe.value; /* Thay đổi tiêu đề của trang Web */
    document.bgColor = document.myForm.MauNen.value; /* Thay đổi màu nền của trang */
    document.fgColor = document.myForm.MauChu.value; /* Thay đổi màu chữ của trang */
    window.defaultStatus = document.myForm.TrangThai.value; /* Thay đổi dòng trạng thái của cửa sổ */
}
