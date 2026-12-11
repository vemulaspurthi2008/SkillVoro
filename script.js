// ==========================================
// SkillVoro - MAIN JAVASCRIPT
// ==========================================

const exploreButton = document.querySelector(".primary-btn");
const coursesSection = document.querySelector("#courses");

if (exploreButton && coursesSection) {

    exploreButton.addEventListener("click", function () {

        coursesSection.scrollIntoView({
            behavior: "smooth"
        });

    });

}

// ==========================================
// OPEN COURSE
// ==========================================

function openCourse(courseName) {

    if (courseName === "C Programming") {

        const lesson = prompt(
            "C Programming Course\n\n" +
            "Enter lesson number:\n\n" +
            "1 - Introduction to C\n" +
            "2 - Variables & Data Types\n" +
            "3 - Operators\n" +
            "4 - If-Else\n" +
            "5 - Loops\n" +
            "6 - Functions\n" +
            "7 - Arrays\n" +
            "8 - Pointers"
        );


        // LESSON 1
        if (lesson === "1") {

            alert(
                "LESSON 1: INTRODUCTION TO C\n\n" +
                "What is C?\n" +
                "C is a general-purpose programming language used " +
                "to create software, operating systems and many other applications.\n\n" +
                "Features of C:\n" +
                "• Simple and fast\n" +
                "• Structured programming\n" +
                "• Portable\n" +
                "• Supports functions\n\n" +
                "First C Program:\n\n" +
                "#include <stdio.h>\n\n" +
                "int main()\n" +
                "{\n" +
                "    printf(\"Hello World\");\n" +
                "    return 0;\n" +
                "}\n\n" +
                "Practice Question:\n" +
                "Write a C program to print your name."
            );

        }


        // LESSON 2
        else if (lesson === "2") {

            alert(
                "LESSON 2: VARIABLES & DATA TYPES\n\n" +
                "A variable is a named memory location used to store data.\n\n" +
                "Common Data Types:\n" +
                "• int - whole numbers\n" +
                "• float - decimal numbers\n" +
                "• char - single character\n" +
                "• double - decimal values\n\n" +
                "Example:\n\n" +
                "int age = 20;\n" +
                "float marks = 85.5;\n" +
                "char grade = 'A';\n\n" +
                "Practice Question:\n" +
                "Write a C program to store your age, marks and grade."
            );

        }


        // LESSON 3
        else if (lesson === "3") {

            alert(
                "LESSON 3: OPERATORS\n\n" +
                "Operators are symbols used to perform operations on data.\n\n" +
                "Arithmetic Operators:\n" +
                "+ Addition\n" +
                "- Subtraction\n" +
                "* Multiplication\n" +
                "/ Division\n" +
                "% Remainder\n\n" +
                "Relational Operators:\n" +
                "== Equal\n" +
                "!= Not equal\n" +
                "> Greater than\n" +
                "< Less than\n\n" +
                "Logical Operators:\n" +
                "&& AND\n" +
                "|| OR\n" +
                "! NOT\n\n" +
                "Example:\n" +
                "int a = 10;\n" +
                "int b = 5;\n" +
                "int sum = a + b;\n\n" +
                "Practice Question:\n" +
                "Write a C program to perform arithmetic operations."
            );

        }


        // LESSON 4
        else if (lesson === "4") {

            alert(
                "LESSON 4: IF-ELSE\n\n" +
                "If-else is a decision-making statement in C.\n\n" +
                "It executes different code depending on whether " +
                "a condition is true or false.\n\n" +
                "Example:\n\n" +
                "int age = 18;\n\n" +
                "if (age >= 18)\n" +
                "{\n" +
                "    printf(\"Eligible to vote\");\n" +
                "}\n" +
                "else\n" +
                "{\n" +
                "    printf(\"Not eligible to vote\");\n" +
                "}\n\n" +
                "Practice Question:\n" +
                "Write a C program to check whether a number is even or odd."
            );

        }


        // LESSON 5
        else if (lesson === "5") {

            alert(
                "LESSON 5: LOOPS\n\n" +
                "A loop is used to repeat a block of code multiple times.\n\n" +
                "Types of Loops:\n" +
                "• for loop\n" +
                "• while loop\n" +
                "• do-while loop\n\n" +
                "For Loop Example:\n\n" +
                "int i;\n\n" +
                "for (i = 1; i <= 5; i++)\n" +
                "{\n" +
                "    printf(\"%d \", i);\n" +
                "}\n\n" +
                "Output:\n" +
                "1 2 3 4 5\n\n" +
                "Practice Question:\n" +
                "Write a C program to print numbers from 1 to 10 using a loop."
            );

        }


        // LESSON 6
        else if (lesson === "6") {

            alert(
                "LESSON 6: FUNCTIONS\n\n" +
                "A function is a block of code that performs a specific task.\n\n" +
                "Functions help us to:\n" +
                "• Reuse code\n" +
                "• Reduce program size\n" +
                "• Make programs easier to understand\n\n" +
                "Types of Functions:\n" +
                "• Library functions\n" +
                "• User-defined functions\n\n" +
                "Example:\n\n" +
                "void greet()\n" +
                "{\n" +
                "    printf(\"Hello Student\");\n" +
                "}\n\n" +
                "Practice Question:\n" +
                "Write a function to add two numbers."
            );

        }


        // LESSON 7
        else if (lesson === "7") {

            alert(
                "LESSON 7: ARRAYS\n\n" +

                "What is an Array?\n" +
                "An array is a collection of elements of the same data type " +
                "stored in continuous memory locations.\n\n" +

                "Example:\n\n" +
                "int numbers[5] = {10, 20, 30, 40, 50};\n\n" +

                "Here:\n" +
                "• numbers is the array name\n" +
                "• 5 is the size of the array\n" +
                "• The array contains 5 integer values\n\n" +

                "Accessing an Array:\n\n" +
                "printf(\"%d\", numbers[0]);\n\n" +
                "Output:\n" +
                "10\n\n" +

                "Remember:\n" +
                "Array index starts from 0.\n\n" +

                "Practice Question:\n" +
                "Write a C program to store and print 5 numbers using an array."
            );

        }


        // LESSON 8
        else if (lesson === "8") {

            alert(
                "LESSON 8: POINTERS\n\n" +

                "What is a Pointer?\n" +
                "A pointer is a variable that stores the memory address " +
                "of another variable.\n\n" +

                "Example:\n\n" +
                "int number = 10;\n" +
                "int *ptr = &number;\n\n" +

                "Here:\n" +
                "• number stores the value 10\n" +
                "• &number gives the address of number\n" +
                "• ptr stores that address\n" +
                "• *ptr gives the value stored at that address\n\n" +

                "Pointers are commonly used with arrays, functions " +
                "and dynamic memory.\n\n" +

                "Practice Question:\n" +
                "Write a C program to display the value and address of a variable."
            );

        }


        // INVALID INPUT
        else {

            alert(
                "Please enter a lesson number from 1 to 8."
            );

        }

    }

    // OTHER COURSES
    else {

        alert(
            courseName +
            "\n\nCourse content will be added soon!"
        );

    }

}
// ==========================================
// PYTHON LESSON COMPLETION
// ==========================================

const completeLessonButton = document.querySelector("#completeLesson");

if (completeLessonButton) {

    const lessonName = window.location.pathname
        .split("/")
        .pop();

    const completedLessons =
        JSON.parse(localStorage.getItem("completedLessons")) || [];

    // Check whether this lesson is already completed
    if (completedLessons.includes(lessonName)) {

        completeLessonButton.textContent =
            "✅ Lesson Completed";

        completeLessonButton.disabled = true;

    }

    // When the button is clicked
    completeLessonButton.addEventListener("click", function () {

        if (!completedLessons.includes(lessonName)) {

            completedLessons.push(lessonName);

            localStorage.setItem(
                "completedLessons",
                JSON.stringify(completedLessons)
            );

            completeLessonButton.textContent =
                "✅ Lesson Completed";

            completeLessonButton.disabled = true;

            alert("Lesson completed successfully! 🎉");

        }

    });

}