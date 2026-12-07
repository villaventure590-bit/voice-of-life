
// VOICES OF LIFE

const form = document.getElementById("answersForm");
const submitButton = document.getElementById("submitButton");
const formMessage = document.getElementById("formMessage");

const resultArea = document.getElementById("resultArea");
const answerSummary = document.getElementById("answerSummary");
const editButton = document.getElementById("editButton");

const endpoint = "https://formspree.io/f/mljndbbq";

const questions = [
    {
        english: "Which is most important for building a successful life?",
        urdu: "ایک کامیاب زندگی بنانے کے لیے سب سے اہم چیز کیا ہے؟"
    },
    {
        english: "Which thing brings the greatest happiness?",
        urdu: "کون سی چیز انسان کو سب سے زیادہ خوشی دیتی ہے؟"
    },
    {
        english: "What is the strongest foundation for a lasting relationship?",
        urdu: "ایک مضبوط اور دیرپا رشتے کی سب سے اہم بنیاد کیا ہے؟"
    },
    {
        english: "What is the biggest challenge in modern life?",
        urdu: "آج کے دور میں زندگی کا سب سے بڑا چیلنج کیا ہے؟"
    },
    {
        english: "If you could improve one thing in society, what would it be?",
        urdu: "اگر آپ معاشرے میں ایک چیز بہتر بنا سکتے تو وہ کیا ہوتی؟"
    },
    {
        english: "Have you ever fallen in love?  if yes which things hurted you?",
        urdu: "کیا آپ کو کبھی کسی سے محبت ہوئی ہے؟"
    },
    {
        english: "Have you ever experienced hostel life? if yes which things you gained atleast four things.",
        urdu: "کیا آپ نے کبھی ہاسٹل کی زندگی گزاری ہے؟"
    }
];


// ANIMATED QUESTION SLIDER

const slides = document.querySelectorAll(".slider-question");
const dotsContainer = document.getElementById("sliderDots");

let currentSlide = 0;
let sliderTimer;

slides.forEach((slide, index) => {
    const dot = document.createElement("span");

    dot.classList.add("dot");

    if (index === 0) {
        dot.classList.add("active");
    }

    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".dot");

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");
}

function startSlider() {

    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {

        currentSlide++;

        if (currentSlide >= slides.length) {
            currentSlide = 0;
        }

        showSlide(currentSlide);

    }, 4000);
}

startSlider();


// DISPLAY ANSWERS AFTER SUCCESSFUL SUBMISSION

function showAnswers() {

    const name = document.getElementById("userName").value.trim();

    answerSummary.innerHTML = "";

    function addSummaryItem(title, answer) {

        const item = document.createElement("div");
        item.className = "summary-item";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = answer || "Not answered.";

        item.appendChild(heading);
        item.appendChild(paragraph);

        answerSummary.appendChild(item);
    }

    addSummaryItem("Your Name | آپ کا نام", name);

    questions.forEach((question, index) => {

        const answer = document.getElementById("answer" + index).value.trim();

        addSummaryItem(
            (index + 1) + ". " + question.english +
            "\n" + question.urdu,
            answer
        );

    });

    resultArea.style.display = "block";

    resultArea.scrollIntoView({
        behavior: "smooth"
    });
}


// SEND ANSWERS TO FORMSPREE

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    formMessage.textContent = "";
    formMessage.className = "";

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Save a copy for the visitor's review
    const submittedName = document.getElementById("userName").value.trim();

    const submittedAnswers = questions.map((question, index) => ({
        question: question.english + " / " + question.urdu,
        answer: document.getElementById("answer" + index).value.trim()
    }));

    submitButton.disabled = true;
    submitButton.textContent = "Submitting...";

    const formData = new FormData(form);

    try {

        const response = await fetch(endpoint, {

            method: "POST",

            body: formData,

            headers: {
                "Accept": "application/json"
            }

        });

        let result = {};

        try {
            result = await response.json();
        } catch (error) {
            result = {};
        }

        if (response.ok) {

            formMessage.textContent =
                "Your answers have been submitted successfully. Thank you!";

            formMessage.className = "success";

            // Show the saved copy, not the now-empty form
            answerSummary.innerHTML = "";

            function addSavedItem(title, answer) {

                const item = document.createElement("div");
                item.className = "summary-item";

                const heading = document.createElement("h3");
                heading.textContent = title;

                const paragraph = document.createElement("p");
                paragraph.textContent = answer || "Not answered.";

                item.appendChild(heading);
                item.appendChild(paragraph);

                answerSummary.appendChild(item);
            }

            addSavedItem("Your Name | آپ کا نام", submittedName);

            submittedAnswers.forEach((item, index) => {
                addSavedItem(
                    (index + 1) + ". " + item.question,
                    item.answer
                );
            });

            resultArea.style.display = "block";

            resultArea.scrollIntoView({
                behavior: "smooth"
            });

            form.reset();

        } else {

            let errorMessage = "Something went wrong. Please try again.";

            if (result.errors && result.errors.length > 0) {
                errorMessage = result.errors
                    .map(error => error.message)
                    .join(" ");
            }

            formMessage.textContent = errorMessage;
            formMessage.className = "error";

        }

    } catch (error) {

        formMessage.textContent =
            "Connection problem. Please check your internet and try again.";

        formMessage.className = "error";

        console.error("Formspree error:", error);

    } finally {

        submitButton.disabled = false;

        submitButton.textContent =
            "Submit My Answers | اپنے جوابات جمع کروائیں";

    }

});


// EDIT ANSWERS

editButton.addEventListener("click", function() {

    resultArea.style.display = "none";

    form.scrollIntoView({
        behavior: "smooth"
    });

});
