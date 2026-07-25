const source = document.getElementById("sourceLanguage");
const target = document.getElementById("targetLanguage");

// Load languages
for (let code in languages) {
    source.innerHTML += `<option value="${code}">${languages[code]}</option>`;

    if (code !== "auto") {
        target.innerHTML += `<option value="${code}">${languages[code]}</option>`;
    }
}

source.value = "en";
target.value = "hi";

// Translate
document.getElementById("translateBtn").addEventListener("click", async function () {

    const text = document.getElementById("inputText").value.trim();

    if (text === "") {
        alert("Please enter some text.");
        return;
    }

    document.getElementById("outputText").value = "Translating...";

    try {

        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source.value}|${target.value}`;

        const response = await fetch(url);

        const data = await response.json();

        if (data.responseData) {
            document.getElementById("outputText").value =
                data.responseData.translatedText;
        } else {
            document.getElementById("outputText").value =
                "Translation failed.";
        }

    } catch (error) {

        console.log(error);

        document.getElementById("outputText").value =
            "Translation service unavailable.";

    }

});

// Copy
document.getElementById("copyBtn").addEventListener("click", function () {

    const output = document.getElementById("outputText");

    if (output.value === "") {
        alert("Nothing to copy!");
        return;
    }

    navigator.clipboard.writeText(output.value);

    alert("Copied Successfully!");

});

// Clear
document.getElementById("clearBtn").addEventListener("click", function () {

    document.getElementById("inputText").value = "";
    document.getElementById("outputText").value = "";

});

// Swap Languages
document.getElementById("swapBtn").addEventListener("click", function () {

    let temp = source.value;
    source.value = target.value;
    target.value = temp;

    let input = document.getElementById("inputText").value;
    document.getElementById("inputText").value =
        document.getElementById("outputText").value;
    document.getElementById("outputText").value = input;

});