/**
Kullanıcıdan rol bilgisini prompt ile alınız (admin, editor, user).
Rolüne göre aşağıdaki çıktıları yazdırınız:

admin → "Tüm yetkilere sahipsiniz"
editor → "İçerik düzenleyebilirsiniz"
user → "Sadece görüntüleme yetkiniz var"

Diğer durumlar → "Geçersiz rol"

Sonucu console'a yazdıralım.
*/

let userPermissionLevel = prompt("Yetki Seviyenizi Giriniz");

switch (true) {
  case ((userPermissionLevel === "admin") || (userPermissionLevel === "Admin")):
    console.log("Tüm Yetkilere Sahipsiniz");
    break;
  case ((userPermissionLevel === "editör") || (userPermissionLevel === "Editör")):
    console.log("İçerik Düzenleyebilirsiniz");
    break;
  case ((userPermissionLevel === "user") || (userPermissionLevel === "User")):
    console.log("Sadece Görüntüleme Yetkiniz Var");
    break;
  default:
    console.log("Geçersiz Yetki Girdiniz")
    break;
}