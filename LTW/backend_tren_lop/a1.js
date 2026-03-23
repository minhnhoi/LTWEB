function dangNhap(){

    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if(user == ""){
        alert("tên đăng nhập không để trống!");
    }
    else if(pass == ""){
        alert("mật khẩu không để trống!");
    }
    else if(user == "anhttv" && pass == "123"){
        document.getElementById("ketqua").innerHTML = "xin chào anhttv!";
    }
    else{
        document.getElementById("ketqua").innerHTML = "nhập sai";
    }

}

function lamLai(){
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";
    document.getElementById("ketqua").innerHTML = "";
}