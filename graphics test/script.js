// const mcqs = [
// { q:"The brain of the computer is called:", o:["RAM","CPU","Hard Disk","Monitor"], a:1 },
//  { q:"Which of these is an input device?", o:["Keyboard","Monitor","Speaker","Printer"], a:0 },
//  { q:"Which of these is an output device?", o:["Mouse","Printer","Keyboard","Scanner"], a:1 },
//  { q:"What is the primary function of RAM?", o:["Store data permanently","Store data temporarily","Process graphics","Print documents"], a:1 },
//  { q:"ROM stands for:", o:["Read Only Memory","Random Operating Memory","Run On Monitor","Ready Operating Module"], a:0 },
//  { q:"Which key is used to copy selected data?", o:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"], a:0 },
//  { q:"Ctrl + V is used for:", o:["Paste","Copy","Cut","Undo"], a:0 },
//  { q:"The extension of a Word document is:", o:[".xls",".ppt",".doc / .docx",".txt"], a:2 },
//  { q:"MS Excel is mainly used for:", o:["Presentations","Word Processing","Spreadsheets & Calculations","Drawing"], a:2 },
//  { q:"The shortcut key to undo an action is:", o:["Ctrl + Y","Ctrl + Z","Ctrl + X","Ctrl + C"], a:1 },
//  { q:"Which device is used to point and click on-screen items?", o:["Keyboard","Mouse","Monitor","Scanner"], a:1 },
//  { q:"Which of these stores data permanently?", o:["RAM","Hard Disk","CPU","Cache"], a:1 },
//  { q:"Which device is used to display computer output?", o:["Keyboard","Monitor","Mouse","Scanner"], a:1 },
//  { q:"Which device is used to scan printed pages?", o:["Printer","Scanner","Monitor","CPU"], a:1 },
//  { q:"Which is NOT an input device?", o:["Keyboard","Mouse","Monitor","Scanner"], a:2 },
//  { q:"Which is NOT an output device?", o:["Printer","Monitor","Speaker","Keyboard"], a:3 },
//  { q:"CPU stands for:", o:["Central Process Unit","Central Processing Unit","Central Print Unit","Central Power Unit"], a:1 },
//  { q:"Which device is used to store large amounts of data?", o:["RAM","Hard Disk","Keyboard","CPU"], a:1 },
//  { q:"USB stands for:", o:["Universal Serial Bus","Universal System Backup","Unique Serial Bus","United System Backup"], a:0 },
//  { q:"Which device connects the computer to the internet via cable?", o:["Modem","Printer","Scanner","Mouse"], a:0 },
//  { q:"MS Word is used for:", o:["Typing documents","Calculations","Presentations","Drawing"], a:0 },
//  { q:"MS PowerPoint is used for:", o:["Spreadsheets","Presentations","Word Processing","Coding"], a:1 },
//  { q:"MS Excel is used for:", o:["Presentations","Word Processing","Spreadsheets & Charts","Video Editing"], a:2 },
//  { q:"Operating System is used to:", o:["Run applications","Manage hardware","Both a & b","None"], a:2 },
//  { q:"Which is an example of an Operating System?", o:["Windows","MS Word","Chrome","Excel"], a:0 },
//  { q:"Browser software is used for:", o:["Watching movies","Internet surfing","Typing documents","Drawing"], a:1 },
//  { q:"Which software is used to play media files?", o:["Media Player","MS Excel","WordPad","Photoshop"], a:0 },
//  { q:"Antivirus software is used to:", o:["Increase speed","Protect from viruses","Create documents","Play games"], a:1 },
//  { q:"Which software allows communication online?", o:["MS Word","MS Excel","Email client","PowerPoint"], a:2 },
//  { q:"The extension of an Excel file is:", o:[".doc/.docx",".xls/.xlsx",".ppt",".txt"], a:1 },
//  { q:"IP address is used to:", o:["Identify a computer on a network","Print documents","Store files","Copy data"], a:0 },
//  { q:"Which device connects multiple computers in a network?", o:["Router","CPU","Monitor","Keyboard"], a:0 },
//  { q:"Wi-Fi stands for:", o:["Wireless Fidelity","Wired Fidelity","Wide Fidelity","Wireless Function"], a:0 },
//  { q:"Which of these is a search engine?", o:["Google","Windows","Excel","Word"], a:0 },
//  { q:"URL stands for:", o:["Uniform Resource Locator","Universal Resource Link","Unique Resource Locator","Uniform Reference Link"], a:0 },
//  { q:"Which of these is an online communication tool?", o:["Email","MS Word","Notepad","Paint"], a:0 },
//  { q:"Cloud storage allows:", o:["Storing files on the internet","Typing documents","Printing files","Drawing pictures"], a:0 },
//  { q:"HTTPS means:", o:["Secure connection","Fast connection","Mobile connection","Free connection"], a:0 },
//  { q:"Which is a social media platform?", o:["Facebook","Excel","MS Word","Windows"], a:0 },
//  { q:"Firewall is used to:", o:["Block unauthorized access","Play media","Type documents","Connect printer"], a:0 },
// { q:"Ctrl + A is used to:", o:["Copy","Paste","Select all","Undo"], a:2 },
// { q:"Ctrl + S is used to:", o:["Save","Select all","Paste","Copy"], a:0 },
// { q:"Ctrl + X is used to:", o:["Copy","Cut","Paste","Undo"], a:1 },
// { q:"Ctrl + P is used to:", o:["Print","Paste","Save","Undo"], a:0 },
// { q:"F1 key is used for:", o:["Help","Save","Print","Undo"], a:0 },
// { q:"Shortcut to open a new Word document:", o:["Ctrl + N","Ctrl + O","Ctrl + S","Ctrl + P"], a:0 },
// { q:"Backspace key is used to:", o:["Delete left","Delete right","Save file","Print file"], a:0 },
// { q:"Delete key is used to:", o:["Delete right","Delete left","Undo action","Save file"], a:0 },
// { q:"Zoom in/out in Word or Excel:", o:["Ctrl + +/-","Ctrl + S","Ctrl + Z","Ctrl + P"], a:0 },
// { q:"File extension of a text file:", o:[".doc",".txt",".xls",".ppt"], a:1 }

// ];

// let score = 0;

// function loadQuiz() {
//   const quiz = document.getElementById("quizBox");
//   quiz.innerHTML = "";

//   mcqs.forEach((q, i) => {
//     const box = document.createElement("div");
//     box.className = "question-box";

//     box.innerHTML = `<h3>${i+1}. ${q.q}</h3>`;

//     q.o.forEach((opt, idx) => {
//       const optDiv = document.createElement("div");
//       optDiv.className = "option";
//       optDiv.innerText = opt;

//       optDiv.onclick = () => {
//         const all = box.querySelectorAll(".option");
//         all.forEach(o => o.classList.add("disabled"));

//         if (idx === q.a) {
//           optDiv.classList.add("correct");
//           score++;
//         } else {
//           optDiv.classList.add("wrong");
//           all[q.a].classList.add("correct");
//         }

//         document.getElementById("resultBox").innerHTML = 
//           `Score: ${score}/${mcqs.length}`;
//       };

//       box.appendChild(optDiv);
//     });

//     quiz.appendChild(box);
//   });
// }

// loadQuiz();



// --- GOOGLE FORM CONFIGURATION ---
// IMPORTANT: If you are using a separate Google Form for Graphics Designing, 
// REPLACE the FORM_URL below with that form's unique response URL.
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScG7cz8qNqNSiUoRU4tOIMUdzIvZZCF7XtMP_WQ6KLXQgUOjg/formResponse';

// CONFIRMED ENTRY IDs (Assumed to be the same structure as previous tests)
const ENTRY_STUDENT_NAME = 'entry.1818229594'; // Student Name
const ENTRY_MARKS = 'entry.2061255577';       // Final Score/Marks
const ENTRY_COURSE = 'entry.373136947';       // Course Name 
// ----------------------------------------------------------------

const mcqs = [
    { q:"The brain of the computer is called:", o:["RAM","CPU","Hard Disk","Monitor"], a:1 },
    { q:"Which of these is an input device?", o:["Keyboard","Monitor","Speaker","Printer"], a:0 },
    { q:"Which of these is an output device?", o:["Mouse","Printer","Keyboard","Scanner"], a:1 },
    { q:"What is the primary function of RAM?", o:["Store data permanently","Store data temporarily","Process graphics","Print documents"], a:1 },
    { q:"ROM stands for:", o:["Read Only Memory","Random Operating Memory","Run On Monitor","Ready Operating Module"], a:0 },
    { q:"Which key is used to copy selected data?", o:["Ctrl + C","Ctrl + V","Ctrl + X","Ctrl + Z"], a:0 },
    { q:"Ctrl + V is used for:", o:["Paste","Copy","Cut","Undo"], a:0 },
    { q:"The extension of a Word document is:", o:[".xls",".ppt",".doc / .docx",".txt"], a:2 },
    { q:"MS Excel is mainly used for:", o:["Presentations","Word Processing","Spreadsheets & Calculations","Drawing"], a:2 },
    { q:"The shortcut key to undo an action is:", o:["Ctrl + Y","Ctrl + Z","Ctrl + X","Ctrl + C"], a:1 },
    { q:"Which device is used to point and click on-screen items?", o:["Keyboard","Mouse","Monitor","Scanner"], a:1 },
    { q:"Which of these stores data permanently?", o:["RAM","Hard Disk","CPU","Cache"], a:1 },
    { q:"Which device is used to display computer output?", o:["Keyboard","Monitor","Mouse","Scanner"], a:1 },
    { q:"Which device is used to scan printed pages?", o:["Printer","Scanner","Monitor","CPU"], a:1 },
    { q:"Which is NOT an input device?", o:["Keyboard","Mouse","Monitor","Scanner"], a:2 },
    { q:"Which is NOT an output device?", o:["Printer","Monitor","Speaker","Keyboard"], a:3 },
    { q:"CPU stands for:", o:["Central Process Unit","Central Processing Unit","Central Print Unit","Central Power Unit"], a:1 },
    { q:"Which device is used to store large amounts of data?", o:["RAM","Hard Disk","Keyboard","CPU"], a:1 },
    { q:"USB stands for:", o:["Universal Serial Bus","Universal System Backup","Unique Serial Bus","United System Backup"], a:0 },
    { q:"Which device connects the computer to the internet via cable?", o:["Modem","Printer","Scanner","Mouse"], a:0 },
    { q:"MS Word is used for:", o:["Typing documents","Calculations","Presentations","Drawing"], a:0 },
    { q:"MS PowerPoint is used for:", o:["Spreadsheets","Presentations","Word Processing","Coding"], a:1 },
    { q:"MS Excel is used for:", o:["Presentations","Word Processing","Spreadsheets & Charts","Video Editing"], a:2 },
    { q:"Operating System is used to:", o:["Run applications","Manage hardware","Both a & b","None"], a:2 },
    { q:"Which is an example of an Operating System?", o:["Windows","MS Word","Chrome","Excel"], a:0 },
    { q:"Browser software is used for:", o:["Watching movies","Internet surfing","Typing documents","Drawing"], a:1 },
    { q:"Which software is used to play media files?", o:["Media Player","MS Excel","WordPad","Photoshop"], a:0 },
    { q:"Antivirus software is used to:", o:["Increase speed","Protect from viruses","Create documents","Play games"], a:1 },
    { q:"Which software allows communication online?", o:["MS Word","MS Excel","Email client","PowerPoint"], a:2 },
    { q:"The extension of an Excel file is:", o:[".doc/.docx",".xls/.xlsx",".ppt",".txt"], a:1 },
    { q:"IP address is used to:", o:["Identify a computer on a network","Print documents","Store files","Copy data"], a:0 },
    { q:"Which device connects multiple computers in a network?", o:["Router","CPU","Monitor","Keyboard"], a:0 },
    { q:"Wi-Fi stands for:", o:["Wireless Fidelity","Wired Fidelity","Wide Fidelity","Wireless Function"], a:0 },
    { q:"Which of these is a search engine?", o:["Google","Windows","Excel","Word"], a:0 },
    { q:"URL stands for:", o:["Uniform Resource Locator","Universal Resource Link","Unique Resource Locator","Uniform Reference Link"], a:0 },
    { q:"Which of these is an online communication tool?", o:["Email","MS Word","Notepad","Paint"], a:0 },
    { q:"Cloud storage allows:", o:["Storing files on the internet","Typing documents","Printing files","Drawing pictures"], a:0 },
    { q:"HTTPS means:", o:["Secure connection","Fast connection","Mobile connection","Free connection"], a:0 },
    { q:"Which is a social media platform?", o:["Facebook","Excel","MS Word","Windows"], a:0 },
    { q:"Firewall is used to:", o:["Block unauthorized access","Play media","Type documents","Connect printer"], a:0 },
    { q:"Ctrl + A is used to:", o:["Copy","Paste","Select all","Undo"], a:2 },
    { q:"Ctrl + S is used to:", o:["Save","Select all","Paste","Copy"], a:0 },
    { q:"Ctrl + X is used to:", o:["Copy","Cut","Paste","Undo"], a:1 },
    { q:"Ctrl + P is used to:", o:["Print","Paste","Save","Undo"], a:0 },
    { q:"F1 key is used for:", o:["Help","Save","Print","Undo"], a:0 },
    { q:"Shortcut to open a new Word document:", o:["Ctrl + N","Ctrl + O","Ctrl + S","Ctrl + P"], a:0 },
    { q:"Backspace key is used to:", o:["Delete left","Delete right","Save file","Print file"], a:0 },
    { q:"Delete key is used to:", o:["Delete right","Delete left","Undo action","Save file"], a:0 },
    { q:"Zoom in/out in Word or Excel:", o:["Ctrl + +/-","Ctrl + S","Ctrl + Z","Ctrl + P"], a:0 },
    { q:"File extension of a text file:", o:[".doc",".txt",".xls",".ppt"], a:1 }
];

let score = 0;
let answeredCount = 0;
const totalQuestions = mcqs.length;
let quizCompleted = false;

function loadQuiz() {
    const quiz = document.getElementById("quizBox");
    quiz.innerHTML = "";

    mcqs.forEach((q, i) => {
        const box = document.createElement("div");
        box.className = "question-box";

        box.innerHTML = `<h3>${i+1}. ${q.q}</h3>`;

        q.o.forEach((opt, idx) => {
            const optDiv = document.createElement("div");
            optDiv.className = "option";
            optDiv.innerText = opt;

            optDiv.onclick = () => {
                if (quizCompleted) return;
                
                const all = box.querySelectorAll(".option");
                all.forEach(o => o.classList.add("disabled"));

                if (idx === q.a) {
                    optDiv.classList.add("correct");
                    score++;
                } else {
                    optDiv.classList.add("wrong");
                    all[q.a].classList.add("correct");
                }
                
                answeredCount++;
                document.getElementById("resultBox").innerHTML = 
                    `Score: ${score}/${totalQuestions}`;

                if (answeredCount === totalQuestions) {
                    document.getElementById("submitButton").disabled = false;
                }
            };

            box.appendChild(optDiv);
        });

        quiz.appendChild(box);
    });
}

// --- SUBMISSION LOGIC ---

document.getElementById('quizForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Check if the name is entered and all questions answered
    const studentName = document.getElementById('name').value.trim();
    if (!studentName || answeredCount < totalQuestions) {
        alert("Please answer all questions and enter your name before submitting.");
        return;
    }

    // Lock the quiz and disable the button
    quizCompleted = true;
    document.getElementById("submitButton").disabled = true;
    
    const data = new FormData();
    data.append(ENTRY_STUDENT_NAME, studentName);
    data.append(ENTRY_MARKS, score);
    data.append(ENTRY_COURSE, "GRAPHIC DESIGNING"); // Course name for this test

    const options = {
        method: 'POST',
        body: new URLSearchParams(data),
        mode: 'no-cors' 
    };

    fetch(FORM_URL, options)
        .then(response => {
            document.getElementById("resultBox").innerHTML = 
                `✅ Submission Complete! Score: ${score}/${totalQuestions}. Data recorded for **GRAPHIC DESIGNING**.`;
        })
        .catch(error => {
            console.error('Submission failed:', error);
            document.getElementById("resultBox").innerHTML = 
                `⚠️ Submission failed! Score: ${score}/${totalQuestions}. Please check the console for errors.`;
        });
});

loadQuiz();