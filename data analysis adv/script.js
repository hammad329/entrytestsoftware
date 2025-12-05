// --- GOOGLE FORM CONFIGURATION (UPDATED WITH CONFIRMED IDs) ---
const FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLScG7cz8qNqNSiUoRU4tOIMUdzIvZZCF7XtMP_WQ6KLXQgUOjg/formResponse';

// Confirmed Entry IDs from payload
const ENTRY_STUDENT_NAME = 'entry.1818229594'; // Student Name
const ENTRY_MARKS = 'entry.2061255577';       // Final Score/Marks
const ENTRY_COURSE = 'entry.373136947';       // Course Name (Will be set to "DA ADVANCED")
// ----------------------------------------------------------------

const mcqs = [
    { q:"Python: Which library is used for DataFrames?", o:["NumPy", "Pandas", "Matplotlib", "Scikit-learn"], a:1 }, // Corrected answer: Pandas is index 1
    { q:"Statistics: The middle value in sorted data is called what?", o:["Mean", "Mode", "Median", "Standard Deviation"], a:2 }, // Corrected answer: Median is index 2
    { q:"SQL: Which clause filters records?", o:["ORDER BY", "GROUP BY", "WHERE", "SELECT"], a:2 },
    { q:"Excel: Which function searches the first column and returns a value from the same row?", o:["SUMIF", "INDEX", "VLOOKUP", "CONCATENATE"], a:2 }, // Corrected answer: VLOOKUP is index 2
    { q:"Visualization: Best chart to show distribution of one numeric variable??", o:["Pie Chart", "Scatter Plot", "Histogram", "Line Chart"], a:2 },
    { q:"Power BI: Language for calculated columns/measures?", o:["Python", "M Query", "SQL", "DAX"], a:3 }, // Corrected answer: DAX is index 3
    { q:"Data Cleaning: Empty cells (Age) are called what?", o:["Null/Missing", "Zero Values", "Outliers", "Duplicates"], a:0 }, // Corrected answer: Null/Missing is index 0
    { q:"Python: Output of print(10 % 3)?", o:["3", "1", "10", "3.33"], a:1 }, // Corrected answer: 10 % 3 = 1 (remainder), index 1
    { q:"SQL: Command to retrieve data?", o:["GET", "EXTRACT", "PULL", "SELECT"], a:3 }, // Corrected answer: SELECT is index 3
    { q:"EDA: What does EDA stand for?", o:["Essential Data Assessment", "Exploratory Data Analysis", "External Database Access", "Error Detection Algorithm"], a:1 },
    { q:"Excel: Feature to summarize large data without formulas?", o:["Conditional Formatting", "Pivot Table", "Data Validation", "Goal Seek"], a:1 },
    { q:"Statistics: What measures data spread around the mean?", o:["Average", "Standard Deviation", "Correlation", "Frequency"], a:1 },
    { q:"Python: Final value of x after the loop?", o:["2", "4", "6", "3"], a:2 }, // Assuming the original question implies a simple loop resulting in 6 (index 2) - please ensure the original question is accurate as it was missing from your prompt.
    { q:"SQL: Correct query to get total sales per region?", o:["SELECT…WHERE", "SELECT…GROUP BY", "SELECT…ORDER BY", "SELECT…HAVING"], a:1 },
    { q:"Statistics: Meaning of correlation r = 0.85?", o:["Strong Positive Relationship", "Strong Negative Relationship", "No Relationship", "Perfect Relationship"], a:0 }, // Corrected option and answer: r=0.85 is Strong Positive (index 0)
    { q:"Data Cleaning: Why is a text-formatted date a problem?", o:["More Storage", "Can't do time calculations", "Not usable in Pivot", "No problem"], a:1 },
    { q:"SQL: Which JOIN shows only customers who placed an order?", o:["LEFT JOIN", "FULL OUTER JOIN", "INNER JOIN", "CROSS JOIN"], a:2 },
    { q:"Power BI: Function needed to fix the measure to (USA) only?", o:["SUM", "CALCULATE", "AVERAGE", "RELATED"], a:1 },
    { q:"Visualization: How to smooth a noisy line chart??", o:["Pie Chart", "Moving Average", "Remove Data", "Log Scale"], a:1 }, // Corrected answer: Moving Average is index 1
    { q:"Excel: What stays fixed in =A1*$B$1 when dragged down?", o:["A1 changes, $B$1 fixed", "Both change", "None change", "Error"], a:0 }, // Corrected answer: A1 changes, $B$1 fixed (absolute reference) is index 0
    { q:"EDA: If mean > median, what does it indicate?", o:["Symmetrical", "Negatively skewed", "Positively skewed", "Missing Data"], a:2 }, // Corrected answer: Mean > Median = Positively skewed is index 2
    { q:"Python: How to access the last list element?", o:["my_data[last]", "my_data[-1]", "my_data[0]", "my_data.end()"], a:1 },
    { q:"SQL: Clause combo to get top 5 highest-paid employees", o:["ORDER BY ASC LIMIT 5", "GROUP BY MAX 5", "ORDER BY DESC LIMIT 5", "SORT BY TOP 5"], a:2 },
    { q:"Scenario: Why is “cut ice cream price to raise sunglasses sales” flawed?", o:["Guaranteed", "Spurious correlation", "Raise price", "Run regression"], a:1 },
    { q:"SQL: Best method to find customers who bought in 2023 but not in 2024?", o:["Manual check", "LEFT JOIN with NULL", "INNER JOIN", "Sum both years"], a:1 },
    { q:"Missing Data: Standard approach when 5% and 90% values are missing?", o:["Delete rows", "Impute & drop column", "Fill mean", "Fill 0"], a:1 },
    { q:"Modeling: Correct relationship between Sales (many rows) and Products (few rows)?", o:["One-to-One", "Many-to-Many", "Many-to-One", "No relationship"], a:2 }, // Corrected answer: Sales(many) to Products(one) is Many-to-One, index 2
    { q:"Hypothesis: With p = 0.03 and alpha = 0.05, what is the conclusion?", o:["Fail to reject", "Reject null", "3% better", "97% wrong"], a:1 }, // Corrected answer: p < alpha, so Reject null hypothesis, index 1
    { q:"Python: Correct syntax to filter rows where City = 'London'?", o:["df[City='London']", "df[df['City'] == 'London']", "df.filter(City='London')", "df.query(City='London')"], a:1 }, // Corrected options and answer: df[df['City'] == 'London'] is standard, index 1
    { q:"Reasoning: What is the misleading trick when Y-axis starts at 5000, and what's the fix?", o:["Truncated axis, fix: start at 0", "Overplotting, fix: jitter", "Data ink ratio, fix: remove gridlines", "Simpson’s paradox, fix: aggregate"], a:0 } // Corrected options and answer: Truncated axis, index 0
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
                if (quizCompleted) return; // Prevent clicking after submission
                
                const all = box.querySelectorAll(".option");
                all.forEach(o => o.classList.add("disabled"));

                if (idx === q.a) {
                    optDiv.classList.add("correct");
                    score++;
                } else {
                    optDiv.classList.add("wrong");
                    all[q.a].classList.add("correct");
                }
                
                // Update score display and count answers
                answeredCount++;
                document.getElementById("resultBox").innerHTML = `Score: ${score}/${totalQuestions}`;

                // Enable submit button once all questions are answered
                if (answeredCount === totalQuestions) {
                    document.getElementById("submitButton").disabled = false;
                }
            };

            box.appendChild(optDiv);
        });

        quiz.appendChild(box);
    });
}

// --- NEW SUBMISSION LOGIC ---

document.getElementById('quizForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Check if the name is entered
    const studentName = document.getElementById('name').value.trim();
    if (!studentName || answeredCount < totalQuestions) {
        alert("Please answer all questions and enter your name before submitting.");
        return;
    }

    // Lock the quiz and disable the button
    quizCompleted = true;
    document.getElementById("submitButton").disabled = true;
    
    // Update the finalScore hidden input for submission
    document.getElementById('finalScore').value = score;

    const data = new FormData();
    data.append(ENTRY_STUDENT_NAME, studentName);
    data.append(ENTRY_MARKS, score);
    data.append(ENTRY_COURSE, "DA ADVANCED"); // This is the fixed course name

    const options = {
        method: 'POST',
        body: new URLSearchParams(data),
        mode: 'no-cors' 
    };

    fetch(FORM_URL, options)
        .then(response => {
            // Note: response.ok will be false due to 'no-cors', 
            // but the submission should be registered by Google Forms.
            document.getElementById("resultBox").innerHTML = 
                `✅ Submission Complete! Score: ${score}/${totalQuestions}. Data recorded.`;
            // Optional: Redirect the user or show a final message
            // window.location.href = "thank_you_page.html";
        })
        .catch(error => {
            console.error('Submission failed:', error);
            document.getElementById("resultBox").innerHTML = 
                `⚠️ Submission failed! Score: ${score}/${totalQuestions}. Please check the console for errors.`;
        });
});

loadQuiz();