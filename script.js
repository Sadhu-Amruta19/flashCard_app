const newCardBtn = document.getElementById("newCard");
const clearBtn = document.getElementById("clear");
const card = document.querySelector(".card");
const question = document.querySelector(".question");
const answer = document.querySelector(".answer");
const editBtn = document.querySelector(".edit-btn");
const deleteBtn = document.querySelector(".delete-btn");
const formContainer = document.getElementById("form-container");
const cardContainer = document.querySelector(".card-container");

// event listeners for buttons..............
newCardBtn.addEventListener("click", () => {
  createForm()
});
clearBtn.addEventListener("click", clearCards);
// editBtn.addEventListener("click", function (e) {   // no need to add event listener to edit button as it is dynamically created. Instead we can use event delegation on cardContainer
//   e.preventDefault();
//   const card = e.target.closest(".card");
//   editCard(card);
// });

let editingCard = null; // Variable to keep track of the card being edited

function createForm(card = null) {     // card we set null because we need card parameter for editcard and delete card but no need in new creation of card.
  console.log("create form called......", card);
  const form = document.createElement("form");
  form.classList.add("card-form");

  const questionLabel = document.createElement("label");
  questionLabel.textContent = "Question";
  questionLabel.setAttribute("for", "question");



  let questionInput = document.createElement("textarea");

  questionInput.placeholder = "Enter your question";
  questionInput.required = true;
  questionInput.classList.add("form-input");


  const answerLabel = document.createElement("label");
  answerLabel.textContent = "Answer";
  answerLabel.setAttribute("for", "answer");

  let answerInput = document.createElement("textarea");
  answerInput.placeholder = "Enter the answer";
  answerInput.required = true;
  answerInput.classList.add("form-input");



  // Button Container
  const btnContainer = document.createElement("div");
  btnContainer.classList.add("btn-container");

  let saveBtn = document.createElement("button");
  saveBtn.textContent = "Save Card";
  saveBtn.classList.add("save-btn");

  if (card) {
    questionInput.value = card.querySelector(".question").textContent.trim();
    answerInput.value = card.querySelector(".answer").textContent.trim();
    saveBtn.textContent = "Update Card";

  }

  let cancelBtn = document.createElement("button");
  cancelBtn.textContent = "Cancel";
  cancelBtn.classList.add("cancel-btn");

  btnContainer.append(saveBtn, cancelBtn);

  form.append(
    questionLabel,
    questionInput,
    answerLabel,
    answerInput,
    btnContainer
  );

  formContainer.innerHTML = "";

  formContainer.appendChild(form);

  formContainer.classList.remove("hidden");

  saveBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (editingCard) {
      updateCard(editingCard, questionInput, answerInput);
    } else {
      saveCard(questionInput, answerInput);
    }
  })
}

function updateCard(card, questionInput, answerInput) {
  console.log("Updating card:..........", card);
  console.log("New question...........:", questionInput);
  card.querySelector(".question").textContent = questionInput.value;
  console.log("Updating card question:..............", questionInput.value);
  card.querySelector(".answer").textContent = answerInput.value;
  console.log("Updating card answer:..............", answerInput.value);
  formContainer.classList.add("hidden");
  editingCard = null; // Reset the editingCard variable after updating
}

function saveCard(questionInput, answerInput) {
  const card = document.createElement("div");
  card.classList.add("card");

  const inner = document.createElement("div");
  inner.classList.add("inner");
  const front = document.createElement("div");
  front.classList.add("front");
  const back = document.createElement("div");
  back.classList.add("back");

  const question = document.createElement("div");
  question.classList.add("question");
  question.textContent = questionInput.value;
  // question.innerText = 
  const info = document.createElement("p");
  info.textContent = "Click to flip";
  const answer = document.createElement("div");
  answer.textContent = answerInput.value;
  answer.classList.add("answer");

  back.appendChild(answer);

  inner.append(front, back);
  const actionBtns = document.createElement("div");
  actionBtns.classList.add("action-btns");
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  actionBtns.append(editBtn, deleteBtn);
  // front.appendChild(actionBtns);
  front.append(question, info, actionBtns);
  formContainer.classList.add("hidden");

  card.append(inner);   // card_inner,card_front,card_back
  // cardContainer.innerHTML = "";
  cardContainer.appendChild(card);


}

// card event listener for flipping the card when clicked.

cardContainer.addEventListener("click", function (e) {   // card created dynamically or statically apply event listener to every card. 

  const card = e.target.closest(".card");

  if (!card) return;

  // Don't flip when Edit/Delete is clicked

  if (e.target.closest(".edit-btn")) {    // event delegation no need to add event listner on edit button.
    console.log("edit card clicked.......", card);
    editCard(card);
    return;
  }
  if (e.target.matches(".delete-btn")) {    // closest and matches are used to find the closest ancestor element that matches the specified selector. In this case, it is used to find the closest ancestor element with the class "delete-btn" to determine if the delete button was clicked.
    if (confirm("Are you sure you want to delete this card?")) {
      card.remove();

      formContainer.classList.add("hidden");
    }
    return;
  }
  card.classList.toggle("flipped");


});

function clearCards() {

  if (confirm("Are you sure you want to clear all cards?")) {
    cardContainer.innerHTML = "";
  }

}

function editCard(card) {
  console.log("edit card clicked.......", card);
  editingCard = card; // Set the editingCard variable to the card being edited
  createForm(card);
}



