// ===== COPY =====
function copy(el) {
    const text = el.textContent;
    navigator.clipboard.writeText(text).catch(() => {});
    el.classList.add('copied');
    setTimeout(() => el.classList.remove('copied'), 1200);
}

// ===== RESULT ITEM HELPER =====
function resultItem(label, value, accent) {
    return `<div class="result-item" style="--accent:${accent}">
        <span class="result-label">${label}</span>
        <span class="result-value" onclick="copy(this)" title="Klik untuk menyalin">${value}</span>
    </div>`;
}

// ===== KONVERSI =====
function convert() {
    const number = document.getElementById("number").value.trim();
    const base = parseInt(document.getElementById("fromBase").value);

    if (number === "") {
        alert("Masukkan bilangan!");
        return;
    }

    let decimal;
    switch (base) {
        case 2:  decimal = binaryToDecimal(number); break;
        case 8:  decimal = octalToDecimal(number); break;
        case 10: decimal = parseFloat(number); break;
        case 16: decimal = hexToDecimal(number); break;
    }

    if (isNaN(decimal)) {
        alert("Input tidak valid!");
        return;
    }

    document.getElementById("result").innerHTML =
        resultItem("Desimal", decimal, "#a29bfe") +
        resultItem("Biner", decimalToBinary(decimal), "#55efc4") +
        resultItem("Oktal", decimalToOctal(decimal), "#fdcb6e") +
        resultItem("Hexadesimal", decimalToHex(decimal), "#74b9ff");
}

// ===== PARSE FLOAT DENGAN BASIS =====
function parseFloatBase(str, base) {
    str = str.trim().toUpperCase();
    const bagian = str.split(".");
    const integer = parseInt(bagian[0], base);
    if (bagian.length === 1) return integer;
    if (bagian.length > 2 || isNaN(integer)) return NaN;
    const digit = "0123456789ABCDEF";
    let pecahan = 0;
    for (let i = 0; i < bagian[1].length; i++) {
        const d = digit.indexOf(bagian[1][i]);
        if (d < 0 || d >= base) return NaN;
        pecahan += d / Math.pow(base, i + 1);
    }
    return integer + pecahan;
}

// ===== KALKULATOR =====
function calculate() {
    const num1 = document.getElementById("num1").value.trim();
    const num2 = document.getElementById("num2").value.trim();
    const base = parseInt(document.getElementById("calcBase").value);
    const op = document.getElementById("operator").value;

    const a = parseFloatBase(num1, base);
    const b = parseFloatBase(num2, base);

    if (isNaN(a) || isNaN(b)) {
        alert("Input tidak valid!");
        return;
    }

    let hasil;
    switch (op) {
        case "+": hasil = a + b; break;
        case "-": hasil = a - b; break;
        case "*": hasil = a * b; break;
        case "/":
            if (b === 0) {
                alert("Tidak dapat membagi dengan nol!");
                return;
            }
            hasil = a / b;
            break;
    }

    document.getElementById("calcResult").innerHTML =
        `<div style="font-size:0.82rem;font-weight:600;color:#8892b0;text-transform:uppercase;letter-spacing:0.06em;margin-bottom:0.4rem">Hasil Perhitungan</div>` +
        resultItem("Desimal", hasil, "#a29bfe") +
        resultItem("Biner", decimalToBinary(hasil), "#55efc4") +
        resultItem("Oktal", decimalToOctal(hasil), "#fdcb6e") +
        resultItem("Hexadesimal", decimalToHex(hasil), "#74b9ff");
}

// ===== KONVERSI BANTU =====
function decimalToBinary(number) {
    const integer = Math.floor(number);
    const fraction = number - integer;
    let hasil = integer.toString(2);
    if (fraction === 0) return hasil;
    hasil += ".";
    for (let i = 0; i < 15; i++) {
        fraction *= 2;
        if (fraction >= 1) { hasil += "1"; fraction -= 1; }
        else { hasil += "0"; }
        if (fraction === 0) break;
    }
    return hasil;
}

function decimalToOctal(number) {
    const integer = Math.floor(number);
    const fraction = number - integer;
    let hasil = integer.toString(8);
    if (fraction === 0) return hasil;
    hasil += ".";
    for (let i = 0; i < 15; i++) {
        fraction *= 8;
        hasil += Math.floor(fraction);
        fraction -= Math.floor(fraction);
        if (fraction === 0) break;
    }
    return hasil;
}

function decimalToHex(number) {
    const digit = "0123456789ABCDEF";
    const integer = Math.floor(number);
    const fraction = number - integer;
    let hasil = integer.toString(16).toUpperCase();
    if (fraction === 0) return hasil;
    hasil += ".";
    for (let i = 0; i < 15; i++) {
        fraction *= 16;
        hasil += digit[Math.floor(fraction)];
        fraction -= Math.floor(fraction);
        if (fraction === 0) break;
    }
    return hasil;
}

function binaryToDecimal(binary) {
    const bagian = binary.split(".");
    const integer = parseInt(bagian[0], 2);
    let pecahan = 0;
    if (bagian.length > 1) {
        for (let i = 0; i < bagian[1].length; i++) {
            pecahan += parseInt(bagian[1][i]) * (1 / Math.pow(2, i + 1));
        }
    }
    return integer + pecahan;
}

function octalToDecimal(octal) {
    const bagian = octal.split(".");
    const integer = parseInt(bagian[0], 8);
    let pecahan = 0;
    if (bagian.length > 1) {
        for (let i = 0; i < bagian[1].length; i++) {
            pecahan += parseInt(bagian[1][i]) * (1 / Math.pow(8, i + 1));
        }
    }
    return integer + pecahan;
}

function hexToDecimal(hex) {
    const bagian = hex.toUpperCase().split(".");
    const integer = parseInt(bagian[0], 16);
    const digit = "0123456789ABCDEF";
    let pecahan = 0;
    if (bagian.length > 1) {
        for (let i = 0; i < bagian[1].length; i++) {
            pecahan += digit.indexOf(bagian[1][i]) * (1 / Math.pow(16, i + 1));
        }
    }
    return integer + pecahan;
}

// ===== ENTER KEY =====
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("number").addEventListener("keydown", e => {
        if (e.key === "Enter") convert();
    });
    document.getElementById("num1").addEventListener("keydown", e => {
        if (e.key === "Enter") document.getElementById("num2").focus();
    });
    document.getElementById("num2").addEventListener("keydown", e => {
        if (e.key === "Enter") calculate();
    });
});
