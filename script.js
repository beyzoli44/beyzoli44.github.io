// --- KENDİ GECE MODU (DARK MODE) SİSTEMİMİZ ---
const themeBtn = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme === 'dark') {
  body.classList.add('dark-theme');
  themeBtn.textContent = '☀️';
} else {
  themeBtn.textContent = '🌙';
}

themeBtn.addEventListener('click', () => {
  body.classList.toggle('dark-theme');
  
  if (body.classList.contains('dark-theme')) {
    localStorage.setItem('portfolio-theme', 'dark');
    themeBtn.textContent = '☀️';
  } else {
    localStorage.setItem('portfolio-theme', 'light');
    themeBtn.textContent = '🌙';
  }
});


// --- İLETİŞİM FORMU KONTROLLERİ VE MAİL GÖNDERİMİ ---
async function handleSubmit(event) {
  event.preventDefault(); 
  
  const form = event.target;
  const data = new FormData(form);
  
  // Senin Görseldeki Formspree Linkin
  const formspreeLink = "https://formspree.io/f/xvzdylgl";
  
  try {
    const response = await fetch(formspreeLink, {
      method: 'POST',
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    });
    
    if (response.ok) {
      alert("Harika! Mesajınız başarıyla bana ulaştı. En kısa sürede dönüş yapacağım.");
      form.reset(); 
      updateCharCount(); 
    } else {
      alert("Oops! Mesaj gönderilirken bir sorun oluştu. Lütfen tekrar deneyin.");
    }
  } catch (error) {
    alert("Bağlantı hatası! Lütfen internetinizi kontrol edip tekrar deneyin.");
  }
}

// Karakter Sayacı
function updateCharCount() {
  const textarea = document.getElementById("message");
  const counterDisplay = document.getElementById("charCount");
  const maxLength = 150;
  
  if (textarea && counterDisplay) {
    const count = textarea.value.length;
    
    if(count > maxLength) {
        textarea.value = textarea.value.substring(0, maxLength);
    }
    
    const finalCount = textarea.value.length;
    counterDisplay.textContent = `${finalCount}/${maxLength} karakter`;
    
    if (finalCount >= maxLength - 10) {
      counterDisplay.style.color = "#ff4757"; 
    } else {
      counterDisplay.style.color = ""; 
    }
  }
}