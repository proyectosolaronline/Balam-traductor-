// Textos del WhatsApp del QR en el idioma de la pantalla
(function () {
  const T = {
    "es": ["Enviar por WhatsApp", "Sin número se abren tus contactos.", "Enviar ➤", "Número del turista", "Escribe el número completo o déjalo vacío.", "Traductor Maya"],
    "en": ["Send by WhatsApp", "Without a number, your contacts will open.", "Send ➤", "Phone number", "Enter the full number or leave it empty.", "Maya Translator"],
    "de": ["Per WhatsApp senden", "Ohne Nummer öffnen sich deine Kontakte.", "Senden ➤", "Telefonnummer", "Gib die vollständige Nummer ein oder lass das Feld leer.", "Maya-Übersetzer"],
    "fr": ["Envoyer par WhatsApp", "Sans numéro, vos contacts s’ouvrent.", "Envoyer ➤", "Numéro de téléphone", "Saisissez le numéro complet ou laissez vide.", "Traducteur maya"],
    "it": ["Invia con WhatsApp", "Senza numero si aprono i tuoi contatti.", "Invia ➤", "Numero di telefono", "Scrivi il numero completo o lascia vuoto.", "Traduttore Maya"],
    "pt": ["Enviar pelo WhatsApp", "Sem número, seus contatos serão abertos.", "Enviar ➤", "Número de telefone", "Digite o número completo ou deixe vazio.", "Tradutor Maia"],
    "nl": ["Via WhatsApp sturen", "Zonder nummer openen je contacten.", "Sturen ➤", "Telefoonnummer", "Vul het volledige nummer in of laat leeg.", "Maya-vertaler"],
    "sv": ["Skicka med WhatsApp", "Utan nummer öppnas dina kontakter.", "Skicka ➤", "Telefonnummer", "Skriv hela numret eller lämna tomt.", "Maya-översättare"],
    "tr": ["WhatsApp ile gönder", "Numara yoksa kişileriniz açılır.", "Gönder ➤", "Telefon numarası", "Numaranın tamamını yazın veya boş bırakın.", "Maya Çevirmeni"],
    "ru": ["Отправить в WhatsApp", "Без номера откроются ваши контакты.", "Отправить ➤", "Номер телефона", "Введите полный номер или оставьте поле пустым.", "Переводчик майя"],
    "ar": ["إرسال عبر واتساب", "بدون رقم ستُفتح جهات الاتصال.", "إرسال ➤", "رقم الهاتف", "اكتب الرقم كاملاً أو اتركه فارغاً.", "مترجم المايا"],
    "hi": ["WhatsApp से भेजें", "नंबर न होने पर आपके संपर्क खुलेंगे।", "भेजें ➤", "फ़ोन नंबर", "पूरा नंबर लिखें या खाली छोड़ें।", "माया अनुवादक"],
    "ja": ["WhatsAppで送る", "番号がない場合は連絡先が開きます。", "送信 ➤", "電話番号", "番号をすべて入力するか、空欄にしてください。", "マヤ語翻訳"],
    "ko": ["WhatsApp으로 보내기", "번호가 없으면 연락처가 열립니다.", "보내기 ➤", "전화번호", "전체 번호를 입력하거나 비워 두세요.", "마야어 번역기"],
    "zh-CN": ["用 WhatsApp 发送", "不填号码将打开您的联系人。", "发送 ➤", "电话号码", "请输入完整号码或留空。", "玛雅语翻译"]
  };
  window.waTxt = function (i) {
    const c = document.getElementById("txPop").hidden ? txUI() : txDst.code;
    return (T[c === "yua" ? "es" : c] || T.en)[i];
  };
})();
