// Round 3 Questions - Python Programming Problems

const round3Problems = [
    {
        title: "Fibonacci Sequence",
        description: "Write a function that returns the nth number in the Fibonacci sequence. The Fibonacci sequence starts with 0 and 1, and each subsequent number is the sum of the previous two numbers.",
        examples: [
            {
                input: "0",
                output: "0",
                explanation: "The 0th Fibonacci number is 0"
            },
            {
                input: "1",
                output: "1",
                explanation: "The 1st Fibonacci number is 1"
            },
            {
                input: "5",
                output: "5",
                explanation: "The sequence is: 0, 1, 1, 2, 3, 5"
            },
            {
                input: "10",
                output: "55",
                explanation: "The 10th Fibonacci number is 55"
            }
        ],
        constraints: [
            "0 ≤ n ≤ 30",
            "Use iterative or recursive approach",
            "Function name should be 'fibonacci'"
        ],
        template: `def fibonacci(n):
    # Write your solution here
    pass

# Test your function
# print(fibonacci(5))  # Should output: 5
# print(fibonacci(10)) # Should output: 55`,
        functionName: "fibonacci",
        testCases: [
            { input: "0", output: "0" },
            { input: "1", output: "1" },
            { input: "2", output: "1" },
            { input: "5", output: "5" },
            { input: "7", output: "13" },
            { input: "10", output: "55" }
        ]
    },
    {
        title: "Check if String is Palindrome",
        description: "Write a function that checks if a given string is a palindrome. A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward and backward. Consider only alphanumeric characters and ignore cases.",
        examples: [
            {
                input: "\"racecar\"",
                output: "True",
                explanation: "\"racecar\" reads the same forwards and backwards"
            },
            {
                input: "\"A man a plan a canal Panama\"",
                output: "True",
                explanation: "Ignoring spaces and cases, it reads the same forwards and backwards"
            },
            {
                input: "\"race a car\"",
                output: "False",
                explanation: "\"raceacar\" is not the same as \"racaecar\""
            },
            {
                input: "\"hello\"",
                output: "False",
                explanation: "\"hello\" is not the same as \"olleh\""
            }
        ],
        constraints: [
            "Consider only alphanumeric characters",
            "Ignore cases and spaces",
            "Function name should be 'is_palindrome'"
        ],
        template: `def is_palindrome(s):
    # Write your solution here
    # Hint: You might want to clean the string first
    pass

# Test your function
# print(is_palindrome("racecar"))  # Should output: True
# print(is_palindrome("A man a plan a canal Panama"))  # Should output: True`,
        functionName: "is_palindrome",
        testCases: [
            { input: "\"racecar\"", output: "True" },
            { input: "\"A man a plan a canal Panama\"", output: "True" },
            { input: "\"race a car\"", output: "False" },
            { input: "\"hello\"", output: "False" },
            { input: "\"Madam\"", output: "True" },
            { input: "\"12321\"", output: "True" }
        ]
    }
];

// Export for use in coding.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = round3Problems;
}
