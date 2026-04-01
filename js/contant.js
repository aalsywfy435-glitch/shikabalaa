document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  document.getElementById("message").innerText = "تم إرسال رسالتك بنجاح ✅";
})
document.getElementById("contactForm").addEventListener("submit", function(e){
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;
    var msg = document.getElementById("msg").value;

    var text = "رسالة جديدة من الموقع:%0A"
             + "الاسم: " + name + "%0A"
             + "الإيميل: " + email + "%0A"
             + "الموبايل: " + phone + "%0A"
             + "الرسالة: " + msg;

    var whatsappNumber = "201XXXXXXXXX";

    var url = "https://wa.me/" + whatsappNumber + "?text=" + text;

    document.getElementById("sendSound").play();

    alert("سيتم تحويلك إلى واتساب لإرسال الرسالة");

    window.open(url, "_blank");
});

