function displayResult(total) {
    console.log("Total Marks:", total);
}

function calculateTotal(marks, callback) {
    let total = 0;

    for (let i = 0; i < marks.length; i++) {
        total += marks[i];
    }

    callback(total);
}

// Ex 1: Using named callback/.'

let studentMarks = [86, 87, 89];

calculateTotal(studentMarks, displayResult);

// Ex 2: Using anonymous callback.';

calculateTotal([76, 87, 88], function(total) {
    console.log("Anonymous Callback Total:", total);
});

function getStudentName(callback) {
    let name = "Rohit";
    callback(name);
}

getStudentName(function(studentName) {
    console.log("Student Name:", studentName);
});