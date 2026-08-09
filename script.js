/* =====================================================
   NATYASUTRA JAVASCRIPT
   ===================================================== */


/* =====================================================
   LEARNING MODAL
   ===================================================== */

function openLearning(title, content) {

    document.getElementById("modal-title").textContent = title;

    document.getElementById("modal-content").textContent = content;

    document
        .getElementById("learning-modal")
        .classList.add("active");

}


function closeLearning() {

    document
        .getElementById("learning-modal")
        .classList.remove("active");

}



/* =====================================================
   RESOURCE CONTENT
   ===================================================== */

const resources = {

    "Study Notes": `
        <h4>Important Bharatanatyam Topics</h4>

        <ul>
            <li>Origin and history of Bharatanatyam</li>
            <li>Nritta, Nritya and Natya</li>
            <li>Abhinaya and its types</li>
            <li>Hasta Mudras</li>
            <li>Adavus and basic positions</li>
            <li>Rasa and Bhava</li>
            <li>Talams and rhythmic concepts</li>
            <li>Important Bharatanatyam terminology</li>
        </ul>

        <h4>Basic Concepts</h4>

        <p>
            Bharatanatyam is one of the major classical
            dance traditions of India. It combines
            rhythmic movement, expression, storytelling,
            music and traditional aesthetics.
        </p>
    `,


    "Revision Sheets": `
        <h4>Quick Revision</h4>

        <ul>
            <li><strong>Nritta:</strong> Pure dance movements.</li>
            <li><strong>Nritya:</strong> Expressive dance.</li>
            <li><strong>Natya:</strong> Dramatic representation.</li>
            <li><strong>Abhinaya:</strong> Means of expression.</li>
            <li><strong>Mudra:</strong> Hand gesture.</li>
            <li><strong>Adavu:</strong> Basic dance movement unit.</li>
            <li><strong>Rasa:</strong> Aesthetic experience.</li>
            <li><strong>Bhava:</strong> Emotion or state expressed.</li>
        </ul>

        <h4>Remember</h4>

        <p>
            Nritta focuses on rhythm and movement,
            while Nritya combines movement with
            expression and meaning.
        </p>
    `,


    "Exam Preparation": `
        <h4>Before Your Examination</h4>

        <ul>
            <li>Revise important definitions.</li>
            <li>Practice Hasta Mudras.</li>
            <li>Revise Adavu names and sequences.</li>
            <li>Study Nritta, Nritya and Natya.</li>
            <li>Revise Rasa and Bhava.</li>
            <li>Review important Talams.</li>
            <li>Practice theory questions.</li>
            <li>Attempt the NatyaSutra Practice Zone.</li>
        </ul>

        <h4>Preparation Tip</h4>

        <p>
            Divide your preparation into theory,
            practical movements, expressions and
            revision. Consistent practice is more
            effective than last-minute preparation.
        </p>
    `,


    "Knowledge Library": `
        <h4>Explore Bharatanatyam Knowledge</h4>

        <ul>
            <li>Indian classical dance traditions</li>
            <li>Bharatanatyam history</li>
            <li>Natya Shastra concepts</li>
            <li>Hasta Mudras</li>
            <li>Adavus</li>
            <li>Abhinaya</li>
            <li>Rasa and Bhava</li>
            <li>Music and Tala</li>
            <li>Traditional costumes and ornaments</li>
            <li>Temple and cultural traditions</li>
        </ul>

        <h4>Learning Goal</h4>

        <p>
            Understand not only how Bharatanatyam
            is performed, but also the knowledge,
            culture and tradition behind every movement.
        </p>
    `

};



function openResource(resourceName) {

    document.getElementById("resource-title").textContent =
        resourceName;

    document.getElementById("resource-content").innerHTML =
        resources[resourceName];

    document
        .getElementById("resource-modal")
        .classList.add("active");

}


function closeResource() {

    document
        .getElementById("resource-modal")
        .classList.remove("active");

}



/* =====================================================
   QUIZ QUESTIONS
   ===================================================== */

const questions = [

    {
        question:
            "Which of the following best describes Nritta?",

        options: [
            "Pure dance focused on rhythm and movement",
            "Dramatic storytelling",
            "Facial expression alone",
            "Stage decoration"
        ],

        answer: 0
    },


    {
        question:
            "In Bharatanatyam, Abhinaya is primarily associated with:",

        options: [
            "Expression and communication of meaning",
            "Only footwork",
            "Costume design",
            "Stage decoration"
        ],

        answer: 0
    },


    {
        question:
            "What is an Adavu?",

        options: [
            "A basic unit of Bharatanatyam movement",
            "A musical instrument",
            "A type of costume",
            "A temple architecture style"
        ],

        answer: 0
    },


    {
        question:
            "Which term refers to the aesthetic experience created in the spectator?",

        options: [
            "Rasa",
            "Tala",
            "Adavu",
            "Nritta"
        ],

        answer: 0
    },


    {
        question:
            "Which of these is associated with hand gestures in Indian classical dance?",

        options: [
            "Hasta Mudra",
            "Tala",
            "Jati",
            "Varnam"
        ],

        answer: 0
    },


    {
        question:
            "Which combination correctly represents the three broad concepts Nritta, Nritya and Natya?",

        options: [
            "Pure dance, expressive dance, dramatic representation",
            "Music, costume, stage",
            "Rhythm, costume, sculpture",
            "Drama, temple, painting"
        ],

        answer: 0
    },


    {
        question:
            "What does Tala primarily refer to?",

        options: [
            "Rhythmic cycle",
            "Hand gesture",
            "Facial expression",
            "Dance costume"
        ],

        answer: 0
    },


    {
        question:
            "Bhava is best understood as:",

        options: [
            "An emotional state or feeling expressed",
            "A rhythmic cycle",
            "A hand ornament",
            "A type of musical instrument"
        ],

        answer: 0
    },


    {
        question:
            "Which aspect is especially important for communicating emotions in Bharatanatyam?",

        options: [
            "Abhinaya",
            "Only footwork",
            "Stage lighting",
            "Costume embroidery"
        ],

        answer: 0
    },


    {
        question:
            "Which statement best describes Bharatanatyam?",

        options: [
            "A classical Indian dance tradition combining rhythm, movement and expression",
            "Only a form of instrumental music",
            "A modern Western dance style",
            "A form of painting"
        ],

        answer: 0
    }

];



/* =====================================================
   QUIZ VARIABLES
   ===================================================== */

let currentQuestion = 0;

let score = 0;

let answered = false;



/* =====================================================
   LOAD QUESTION
   ===================================================== */

function loadQuestion() {

    const questionData =
        questions[currentQuestion];


    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    document.getElementById("score-display").textContent =
        `Score: ${score}`;


    document.getElementById("question").textContent =
        questionData.question;


    const optionsContainer =
        document.getElementById("options");


    optionsContainer.innerHTML = "";


    document.getElementById("quiz-feedback").textContent =
        "";


    const nextButton =
        document.getElementById("next-button");


    nextButton.disabled = true;


    answered = false;


    const progress =
        ((currentQuestion + 1) / questions.length) * 100;


    document.getElementById("progress-bar").style.width =
        `${progress}%`;


    questionData.options.forEach(
        (option, index) => {

            const button =
                document.createElement("button");


            button.textContent =
                `${String.fromCharCode(65 + index)}. ${option}`;


            button.onclick = function() {

                selectAnswer(index);

            };


            optionsContainer.appendChild(button);

        }
    );

}



/* =====================================================
   SELECT ANSWER
   ===================================================== */

function selectAnswer(selectedIndex) {

    if (answered) {
        return;
    }


    answered = true;


    const correctIndex =
        questions[currentQuestion].answer;


    const buttons =
        document.querySelectorAll("#options button");


    buttons.forEach(
        (button, index) => {

            button.disabled = true;


            if (index === correctIndex) {

                button.classList.add("correct");

            }

        }
    );


    if (selectedIndex === correctIndex) {

        score++;

        document.getElementById("quiz-feedback").textContent =
            "✓ Correct! Well done.";

    }

    else {

        buttons[selectedIndex].classList.add("wrong");

        document.getElementById("quiz-feedback").textContent =
            "✦ Incorrect. The correct answer is highlighted.";

    }


    document.getElementById("score-display").textContent =
        `Score: ${score}`;


    document.getElementById("next-button").disabled =
        false;

}



/* =====================================================
   NEXT QUESTION
   ===================================================== */

function nextQuestion() {

    currentQuestion++;


    if (currentQuestion < questions.length) {

        loadQuestion();

    }

    else {

        showResult();

    }

}



/* =====================================================
   SHOW RESULT
   ===================================================== */

function showResult() {

    document.getElementById("question").style.display =
        "none";

    document.getElementById("options").style.display =
        "none";

    document.getElementById("quiz-feedback").style.display =
        "none";

    document.getElementById("next-button").style.display =
        "none";

    document.getElementById("question-number").style.display =
        "none";

    document.getElementById("progress-bar").style.width =
        "100%";


    const result =
        document.getElementById("quiz-result");


    result.style.display = "block";


    document.getElementById("final-score").textContent =
        `You scored ${score} out of ${questions.length}.`;

}



/* =====================================================
   RESTART QUIZ
   ===================================================== */

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    answered = false;


    document.getElementById("question").style.display =
        "block";

    document.getElementById("options").style.display =
        "grid";

    document.getElementById("quiz-feedback").style.display =
        "block";

    document.getElementById("next-button").style.display =
        "block";

    document.getElementById("question-number").style.display =
        "inline";

    document.getElementById("quiz-result").style.display =
        "none";


    loadQuestion();

}



/* =====================================================
   CONTACT FORM
   ===================================================== */

const contactForm =
    document.querySelector(".contact-form");


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            alert(
                "Thank you for connecting with NatyaSutra!"
            );

            contactForm.reset();

        }
    );

}



/* =====================================================
   CLOSE MODALS WHEN CLICKING OUTSIDE
   ===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const learningModal =
            document.getElementById("learning-modal");


        const resourceModal =
            document.getElementById("resource-modal");


        if (event.target === learningModal) {

            closeLearning();

        }


        if (event.target === resourceModal) {

            closeResource();

        }

    }
);



/* =====================================================
   START QUIZ
   ===================================================== */

loadQuestion();