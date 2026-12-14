/**
 * PLAYFAIR CIPHER VISUALIZER - LOGIC ENGINE (V2 Professional)
 * Updated with Tabbed UI and smart mode switching.
 * 
 */

// --- Global State ---
let matrix = [];
let currentMode = 'encrypt'; // 'encrypt' or 'decrypt'
const alphabet = "ABCDEFGHIKLMNOPQRSTUVWXYZ"; 

// DOM Elements
const keyInput = document.getElementById('key-word');
const plaintextArea = document.getElementById('plaintext');
const ciphertextArea = document.getElementById('ciphertext');
const encryptResult = document.getElementById('encrypt-result');
const decryptResult = document.getElementById('decrypt-result');
const gridDisplay = document.getElementById('playfair-grid');
const stepLog = document.getElementById('step-log');

// Views
const encryptView = document.getElementById('encrypt-view');
const decryptView = document.getElementById('decrypt-view');
const tabs = document.querySelectorAll('.tab');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    generateMatrix("");
    setupEventListeners();
    addLog("System initialized. Secure mode active.");
});

function setupEventListeners() {
    // Mode Switching
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            currentMode = tab.dataset.mode;
            
            if (currentMode === 'encrypt') {
                encryptView.style.display = 'block';
                decryptView.style.display = 'none';
            } else {
                encryptView.style.display = 'none';
                decryptView.style.display = 'block';
            }
            addLog(`Switched to ${currentMode.toUpperCase()} mode.`);
        });
    });

    keyInput.addEventListener('input', () => generateMatrix(keyInput.value));

    document.getElementById('main-encrypt-btn').addEventListener('click', () => processText(true));
    document.getElementById('main-decrypt-btn').addEventListener('click', () => processText(false));
    document.getElementById('clear-btn').addEventListener('click', clearAll);
    document.getElementById('copy-btn').addEventListener('click', copyToClipboard);
}

// --- Matrix Generation ---
function generateMatrix(keyword) {
    let cleanKey = keyword.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    let uniqueKey = "";
    for (let char of cleanKey) if (!uniqueKey.includes(char)) uniqueKey += char;

    let fullString = uniqueKey + alphabet;
    let finalKeySet = "";
    for (let char of fullString) if (!finalKeySet.includes(char)) finalKeySet += char;

    matrix = [];
    for (let i = 0; i < 5; i++) matrix.push(finalKeySet.slice(i * 5, i * 5 + 5).split(''));

    renderGrid();
}

function renderGrid() {
    gridDisplay.innerHTML = '';
    matrix.flat().forEach(char => {
        const cell = document.createElement('div');
        cell.className = 'cell';
        cell.textContent = char === 'I' ? 'I/J' : char;
        cell.id = `cell-${char}`;
        gridDisplay.appendChild(cell);
    });
}

// --- Logic ---
function preprocess(text, isEncrypt) {
    let clean = text.toUpperCase().replace(/J/g, 'I').replace(/[^A-Z]/g, '');
    if (!isEncrypt) return clean;

    let processed = "";
    for (let i = 0; i < clean.length; i++) {
        processed += clean[i];
        if (i + 1 < clean.length) {
            if (clean[i] === clean[i + 1]) {
                processed += 'X';
            } else {
                processed += clean[i + 1];
                i++;
            }
        }
    }
    if (processed.length % 2 !== 0) processed += 'X';
    return processed;
}

async function processText(isEncrypt) {
    const inputArea = isEncrypt ? plaintextArea : ciphertextArea;
    const outputDisplay = isEncrypt ? encryptResult : decryptResult;
    
    let text = inputArea.value.trim();
    if (!text) {
        alert("Please provide input text!");
        return;
    }

    if (!keyInput.value) {
        alert("Key Word is required!");
        return;
    }

    const processedText = preprocess(text, isEncrypt);
    if (!isEncrypt && processedText.length % 2 !== 0) {
        alert("Invalid ciphertext length!");
        return;
    }

    let result = "";
    clearHighlights();
    addLog(`Initiating ${isEncrypt ? 'Encryption' : 'Decryption'} sequence...`);

    for (let i = 0; i < processedText.length; i += 2) {
        const a = processedText[i];
        const b = processedText[i + 1];
        const posA = findPosition(a);
        const posB = findPosition(b);

        highlightCells(a, b);
        
        let newPair = "";
        let rule = "";

        if (posA.row === posB.row) {
            const shift = isEncrypt ? 1 : 4;
            newPair += matrix[posA.row][(posA.col + shift) % 5];
            newPair += matrix[posB.row][(posB.col + shift) % 5];
            rule = "Same Row shift";
        } else if (posA.col === posB.col) {
            const shift = isEncrypt ? 1 : 4;
            newPair += matrix[(posA.row + shift) % 5][posA.col];
            newPair += matrix[(posB.row + shift) % 5][posB.col];
            rule = "Same Column shift";
        } else {
            newPair += matrix[posA.row][posB.col];
            newPair += matrix[posB.row][posA.col];
            rule = "Rectangle swap";
        }

        result += newPair;
        addLog(`Pair <span>${a}${b}</span> → <span>${newPair}</span> (${rule})`);
        await new Promise(r => setTimeout(r, 600));
        clearHighlights();
    }

    outputDisplay.textContent = result;
    outputDisplay.style.color = "#00ff00";
    addLog("Sequence complete.");
}

function findPosition(char) {
    for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) if (matrix[r][c] === char) return { row: r, col: c };
    }
}

function highlightCells(a, b) {
    document.getElementById(`cell-${a}`)?.classList.add('highlight');
    document.getElementById(`cell-${b}`)?.classList.add('highlight');
}

function clearHighlights() {
    document.querySelectorAll('.cell').forEach(c => c.classList.remove('highlight'));
}

function addLog(msg) {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.innerHTML = `[${new Date().toLocaleTimeString()}] ${msg}`;
    stepLog.prepend(entry);
}

function clearAll() {
    keyInput.value = "";
    plaintextArea.value = "";
    ciphertextArea.value = "";
    encryptResult.textContent = "Waiting for input...";
    decryptResult.textContent = "Waiting for input...";
    stepLog.innerHTML = '<div class="log-entry">System reset.</div>';
    generateMatrix("");
}

function copyToClipboard() {
    const result = currentMode === 'encrypt' ? encryptResult.textContent : decryptResult.textContent;
    if (result && result !== "Waiting for input...") {
        navigator.clipboard.writeText(result).then(() => addLog("Result copied."));
    }
}
