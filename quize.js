function makeLine(length, noNewLine = false) {
    let line = "";

    if (length === 1) {
        line = "*";
    } else if (length === 2) {
        line = "* *";
    } else if (length === 3) {
        line = " ***";
    } else {
        // الأسطر من الرابع فما فوق تُبنى من أنماط سابقة بدون أسطر جديدة
        line = makeLine(length - 3, true) + " " + makeLine(3, true);
    }

    // نضيف \n فقط إن لم نكن داخل تركيب داخلي
    return noNewLine ? line : line + "\n";
}

function buildTriangle(length) {
    let triangle = "";
    for (let i = 1; i <= length; i++) {
        triangle += makeLine(i);
    }
    return triangle;
}

console.log(buildTriangle(10));