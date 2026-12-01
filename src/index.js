function add(a, b) {
    return a + b;
}

function greet(name = "World") {
    return `Hello, ${name}!`;
}

module.exports = { add, greet };

if (require.main === module) {
    console.log(greet("Release Workflow"));
    console.log("2 + 3 =", add(2, 3));
}