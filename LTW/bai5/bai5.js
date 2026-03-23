function chonco(){

    let size="";

    let arr = document.getElementsByName("co");

    for(let i=0;i<arr.length;i++){

        if(arr[i].checked){
            size = arr[i].value;
        }

    }

    let str = "Kích thước bạn đã chọn là: " + size;

    document.getElementById("coKemDaChon").innerHTML = str;

}