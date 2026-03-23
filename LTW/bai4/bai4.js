function chonKem(){

    let str = "Những loại kem bạn đã chọn là:<br>";

    let arr = document.getElementsByName("kem");

    for(let i=0;i<arr.length;i++){

        if(arr[i].checked){
            str = str + arr[i].value + "<br>";
        }

    }

    document.getElementById("kemDaChon").innerHTML = str;

}