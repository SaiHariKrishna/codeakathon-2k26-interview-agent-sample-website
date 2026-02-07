// Round 1 Questions - Aptitude and Reasoning

const round1Questions = [
    {
        question: "If A = 1, B = 2, C = 3, ..., Z = 26, then what is the sum of the letters in the word 'CODING'?",
        options: ["63", "65", "67", "69"],
        correct: 0
    },
    {
        question: "A train travels 120 km in 2 hours. What is its speed in meters per second?",
        options: ["16.67 m/s", "33.33 m/s", "60 m/s", "120 m/s"],
        correct: 0
    },
    {
        question: "Which number comes next in the sequence: 2, 6, 12, 20, 30, ?",
        options: ["40", "42", "44", "46"],
        correct: 1
    },
    {
        question: "If all Bloops are Razzies and all Razzies are Lazzies, then all Bloops are definitely Lazzies. This statement is:",
        options: ["True", "False", "Cannot be determined", "Partially true"],
        correct: 0
    },
    {
        question: "A clock shows 3:15. What is the angle between the hour and minute hands?",
        options: ["0°", "7.5°", "15°", "22.5°"],
        correct: 1
    },
    {
        question: "If 5 machines can produce 5 widgets in 5 minutes, how long would it take 100 machines to produce 100 widgets?",
        options: ["1 minute", "5 minutes", "20 minutes", "100 minutes"],
        correct: 1
    },
    {
        question: "What is the missing number in the series: 1, 4, 9, 16, ?, 36",
        options: ["20", "25", "30", "32"],
        correct: 1
    },
    {
        question: "If you rearrange the letters 'CIFAIPC' you would get the name of a:",
        options: ["Country", "Animal", "Ocean", "Planet"],
        correct: 2
    },
    {
        question: "A basket contains 6 apples and 4 oranges. If you pick 3 fruits randomly, what is the probability of getting 2 apples and 1 orange?",
        options: ["1/2", "3/10", "1/3", "2/5"],
        correct: 0
    },
    {
        question: "Which of the following is different from the others?",
        options: ["Snake", "Tree", "Tiger", "Bird"],
        correct: 1
    },
    {
        question: "If CAT = 24, DOG = 26, then BIRD = ?",
        options: ["32", "34", "36", "38"],
        correct: 0
    },
    {
        question: "A car covers a distance of 240 km in 4 hours. If it increases its speed by 20 km/h, how much time will it take to cover the same distance?",
        options: ["2 hours", "2.5 hours", "3 hours", "3.5 hours"],
        correct: 2
    },
    {
        question: "Complete the analogy: Book : Pages :: Tree : ?",
        options: ["Leaves", "Branches", "Roots", "Trunk"],
        correct: 0
    },
    {
        question: "If it takes 5 minutes to cut a log into 2 pieces, how long will it take to cut it into 4 pieces?",
        options: ["10 minutes", "15 minutes", "20 minutes", "25 minutes"],
        correct: 1
    },
    {
        question: "What comes next in the pattern: A1, B4, C9, D16, ?",
        options: ["E20", "E25", "F25", "F36"],
        correct: 1
    },
    {
        question: "If ROSE is coded as SPRF, then how is BALL coded?",
        options: ["CBMM", "CAMM", "DBMM", "CBLM"],
        correct: 0
    },
    {
        question: "In a class of 30 students, 18 play cricket and 16 play football. If 8 students play both games, how many students play neither?",
        options: ["2", "4", "6", "8"],
        correct: 1
    },
    {
        question: "Which number is the odd one out: 121, 144, 169, 196, 225, 256",
        options: ["121", "144", "196", "256"],
        correct: 3
    },
    {
        question: "A man is 4 times as old as his son. After 20 years, he will be twice as old as his son. What are their current ages?",
        options: ["Son: 10, Father: 40", "Son: 12, Father: 48", "Son: 15, Father: 60", "Son: 20, Father: 80"],
        correct: 0
    },
    {
        question: "If you have a 3-gallon jug and a 5-gallon jug, how can you measure exactly 4 gallons?",
        options: ["Fill 5, pour into 3, empty 3, pour remaining 2 from 5 into 3, fill 5 again, pour into 3 until full", "Fill 3 twice and pour into 5", "Fill 5, pour 1 gallon out", "Cannot be done"],
        correct: 0
    }
];

// Export for use in quiz.js (this would work in a module system)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = round1Questions;
}
