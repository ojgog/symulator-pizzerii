// Pobranie elementów DOM
console.log("JS DZIAŁA");

const orderBtn = document.getElementById("orderBtn");
const statusP = document.getElementById("status");

// ==========================================
// Funkcja producenta – pieczenie pizzy
// ==========================================
function upieczPizze(rodzaj) {
  return new Promise((resolve, reject) => {
    statusP.innerHTML = `Status: 🍕 Pieczenie pizzy ${rodzaj}...`;
    console.log(`🍕 Zaczynam piec: ${rodzaj}...`);

    setTimeout(() => {
      const los = Math.random();

      if (los > 0.3) {
        resolve(`🍕 Pizza ${rodzaj} gotowa!`);
      } else {
        reject(new Error("🔥 Cholera! Przypaliła się!"));
      }
    }, 3000);
  });
}

// ==========================================
// Funkcja konsumenta – zamówienie
// ==========================================
async function zamowienie() {
  try {
    const wynik = await upieczPizze("Margherita");
    statusP.innerHTML = `Status: ${wynik} 😋 Smacznego!`;
    console.log(wynik);
  } catch (blad) {
    statusP.innerHTML = "Status: ❌ Błąd! Zamawiam w innym lokalu.";
    console.error(blad.message);
  }
}

// ==========================================
// PODPIĘCIE PRZYCISKU
// ==========================================
orderBtn.addEventListener("click", zamowienie);
