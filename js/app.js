"use strict";

const rateBtn = document.querySelectorAll(".rate");
const submitBtn = document.querySelector(".btn");
const container = document.querySelector(".container");
const rateCard = document.getElementById("card-rate");
let rating = 0;

rateBtn.forEach((rate, i) => {
  rate.addEventListener("click", () => {
    rating = rate.getAttribute("data-value");

    //reset all button
    rateBtn.forEach((btn) => btn.classList.remove("active"));

    // activation active class
    rate.classList.toggle("active");

    // unactive disable
    submitBtn.removeAttribute("disabled");
    // submitBtn.disabled = false;

    getRating();
  });
});

const getRating = function () {
  submitBtn.addEventListener("click", () => {
    // hidden rate card
    rateCard.classList.add("hidden");

    const existingThankYou = document.getElementById("thankyou");
    if (existingThankYou) {
      existingThankYou.remove();
    }

    // render card thankyou
    renderCard(rating);
  });
};

const renderCard = function (rating) {
  const thankyou = `<div class="card center thankyou" id="thankyou">
    <img
      src="./images/illustration-thank-you.svg"
      alt="star icon"
      class="img-thankyou"
    />
    <span class="rate-value">You selected ${rating} out of 5</span>
    <p class="title">Thank you!</p>
    <p class="description">
      We appreciate you taking the time to give a rating. If you ever need more
      support, don’t hesitate to get in touch!
    </p>
  </div>`;

  container.insertAdjacentHTML("afterbegin", thankyou);
};
