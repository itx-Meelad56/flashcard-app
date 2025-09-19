let addCardBtn = document.getElementById("addCardBtn");
let modal = document.getElementById("cardModal");
let closeBtn = document.querySelector(".closeBtn");
let cardForm = document.getElementById("cardForm");
let flashcardsContainer = document.getElementById("flashcardsContainer");

let flashcards = JSON.parse(localStorage.getItem("flashcards")) || [];

function renderCards() {
  flashcardsContainer.innerHTML = "";

  flashcards.forEach((card, index) => {
    let cardDiv = document.createElement("div");
    cardDiv.classList.add("flashcard");

    let frontDiv = document.createElement("div");
    frontDiv.classList.add("front");
    frontDiv.textContent = card.question;

    let backDiv = document.createElement("div");
    backDiv.classList.add("back");
    backDiv.textContent = card.answer;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "×";
    deleteBtn.classList.add("deleteBtn");

    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation(); 
      flashcards.splice(index, 1);
      localStorage.setItem("flashcards", JSON.stringify(flashcards));
      renderCards();
    });

    cardDiv.appendChild(deleteBtn);
    cardDiv.appendChild(frontDiv);
    cardDiv.appendChild(backDiv);

    cardDiv.addEventListener("click", () => {
      cardDiv.classList.toggle("flip");
    });

    flashcardsContainer.appendChild(cardDiv);
  });
}

addCardBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

cardForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let question = document.getElementById("questionInput").value.trim();
  let answer = document.getElementById("answerInput").value.trim();

  if (question && answer) {
    let newCard = { question, answer };
    flashcards.push(newCard);

    localStorage.setItem("flashcards", JSON.stringify(flashcards));

    renderCards();

    cardForm.reset();
    modal.style.display = "none";
  }
});

renderCards();