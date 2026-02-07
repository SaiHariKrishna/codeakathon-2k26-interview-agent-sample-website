// Round 2 Questions - Python and AI/ML

const round2Questions = [
    {
        question: "What is the output of the following Python code?\n\nprint([1, 2, 3] + [4, 5, 6])",
        options: ["[1, 2, 3, 4, 5, 6]", "[5, 7, 9]", "Error", "[[1, 2, 3], [4, 5, 6]]"],
        correct: 0
    },
    {
        question: "Which of the following is NOT a mutable data type in Python?",
        options: ["List", "Dictionary", "Set", "Tuple"],
        correct: 3
    },
    {
        question: "What does the following code return?\n\ndef func(x=[]):\n    x.append(1)\n    return x\n\nprint(func())\nprint(func())",
        options: ["[1]\n[1]", "[1]\n[1, 1]", "Error", "None\nNone"],
        correct: 1
    },
    {
        question: "In machine learning, what is overfitting?",
        options: ["When a model performs well on training data but poorly on test data", "When a model performs poorly on both training and test data", "When a model is too simple", "When a model has too few parameters"],
        correct: 0
    },
    {
        question: "Which Python library is primarily used for data manipulation and analysis?",
        options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
        correct: 1
    },
    {
        question: "What is the output of: list(range(3, 10, 2))?",
        options: ["[3, 5, 7, 9]", "[3, 4, 5, 6, 7, 8, 9]", "[3, 5, 7]", "[2, 4, 6, 8]"],
        correct: 0
    },
    {
        question: "In supervised learning, what is a classification problem?",
        options: ["Predicting continuous values", "Predicting discrete categories", "Clustering data points", "Reducing dimensionality"],
        correct: 1
    },
    {
        question: "What is the difference between a list and a tuple in Python?",
        options: ["Lists are mutable, tuples are immutable", "Lists are immutable, tuples are mutable", "No difference", "Lists are faster"],
        correct: 0
    },
    {
        question: "Which algorithm is commonly used for linear regression?",
        options: ["K-means", "Decision Trees", "Gradient Descent", "K-NN"],
        correct: 2
    },
    {
        question: "What does the 'self' parameter represent in Python class methods?",
        options: ["The class itself", "The instance of the class", "A global variable", "The parent class"],
        correct: 1
    },
    {
        question: "In neural networks, what is an activation function?",
        options: ["A function that determines the architecture", "A function that introduces non-linearity", "A function that calculates loss", "A function that optimizes weights"],
        correct: 1
    },
    {
        question: "What is the output of: {'a': 1, 'b': 2}.get('c', 'default')?",
        options: ["None", "Error", "'default'", "'c'"],
        correct: 2
    },
    {
        question: "Which of the following is a characteristic of Random Forest?",
        options: ["Uses only one decision tree", "Cannot handle missing values", "Combines multiple decision trees", "Only works with numerical data"],
        correct: 2
    },
    {
        question: "What does 'len([1, [2, 3], 4])' return?",
        options: ["4", "3", "5", "Error"],
        correct: 1
    },
    {
        question: "In machine learning, what is cross-validation used for?",
        options: ["Training the model", "Evaluating model performance", "Feature selection", "Data preprocessing"],
        correct: 1
    },
    {
        question: "What is the correct way to handle exceptions in Python?",
        options: ["if-else", "try-except", "switch-case", "while-loop"],
        correct: 1
    },
    {
        question: "What is the bias-variance tradeoff in machine learning?",
        options: ["A tradeoff between model complexity and training time", "A tradeoff between underfitting and overfitting", "A tradeoff between accuracy and interpretability", "A tradeoff between supervised and unsupervised learning"],
        correct: 1
    },
    {
        question: "Which method is used to add an element to the end of a Python list?",
        options: ["add()", "insert()", "append()", "extend()"],
        correct: 2
    },
    {
        question: "What is the purpose of the 'fit' method in scikit-learn?",
        options: ["To make predictions", "To train the model", "To evaluate the model", "To preprocess data"],
        correct: 1
    },
    {
        question: "What does the following list comprehension do?\n\n[x**2 for x in range(5) if x % 2 == 0]",
        options: ["[0, 4, 16]", "[0, 1, 4, 9, 16]", "[1, 9]", "[0, 2, 4]"],
        correct: 0
    }
];

// Export for use in quiz.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = round2Questions;
}
