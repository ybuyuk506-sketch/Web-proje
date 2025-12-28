// İletişim formu gönderilince çalışacak kod
var form = document.getElementById('contactForm');

if (form) {
    form.addEventListener('submit', function(event) {
        // Sayfanın yenilenmesini engelle
        event.preventDefault();
        
        // Kullanıcı adını al
        var isim = document.getElementById('name').value;
        
        // Ekrana uyarı ver
        alert("Mesajınız gönderildi. Teşekkürler " + isim + "!");
        
        // Formu temizle
        form.reset();
    });
}