function formvalidation(){
    let Name=document.getElementById("name").value;
    let Email=document.getElementById("email").value; 
    let Phone=document.getElementById("phone").value;
    let Address=document.getElementById("address").value;
    let Message=document.getElementById("message").value;
    if(Name==""||Email==""||address==""||Phone==""||Message==""){
        alert('Please Fill-up Empty Field');
        return false;
    }
    {
        alert('Submition Successfull!!!');
        return true;
    }
}
function showdatetime(){
    let today=new Date();
    document.getElementById("footerdate").innerHTML=today.toLocaleString();
    console.log(today);
    return true;
}
showdatetime()