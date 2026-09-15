const homepage_i = document.getElementById("homepage");
const notebook_i = document.getElementById("notebook-e");
const board_i = document.getElementById("board-e");
const board = document.getElementById("board");
const boardShadow = document.getElementById("board-shadow");
const enclose = document.getElementById("enclose");
const fill = document.getElementById("fill");
const color = document.getElementById("color");
const undoBTN = document.getElementById("undo-board");
const clearBTN = document.getElementById("clear-board");
const importBoardBTN = document.getElementById("import-board");
const saveBoardBTN = document.getElementById("save-board");
const nbmd = document.getElementById("markdown");
const mdout = document.getElementById("md-output");

window.addEventListener("keydown", e => {
    if (!e.altKey || e.key !== "Delete") return;
    e.preventDefault();
    window.close();
});

async function enterFullscreen() {
    if (!document.fullscreenEnabled || document.fullscreenElement) return;

    try { await document.documentElement.requestFullscreen(); }
    catch (error) { alert("Error in fullscreen:", String(error)); }
}

document.addEventListener("pointerdown", enterFullscreen, { once: true });

function resizeBoard() {
    const { width, height } = boardShadow.getBoundingClientRect();
    if (width === 0 || height === 0) return;

    board.setAttribute("width", `${width}px`);
    board.setAttribute("height", `${height}px`);
}

requestAnimationFrame(resizeBoard);
window.addEventListener("resize", resizeBoard);
new ResizeObserver(resizeBoard).observe(boardShadow);

function interfaceSetting(homepage_s, notebook_s, board_s) {
    homepage_i.style.display = homepage_s;
    notebook_i.style.display = notebook_s;
    board_i.style.display = board_s;
}

const newPath = () => document.createElementNS("http://www.w3.org/2000/svg", "path");
const smoothPathData = points => {
    if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
    if (points.length === 2) {
        return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y}`;
    }

    let data = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const point = points[i];
        const nextPoint = points[i + 1];
        const midpoint = {
            x: (point.x + nextPoint.x) / 2,
            y: (point.y + nextPoint.y) / 2
        };
        data += ` Q ${point.x} ${point.y} ${midpoint.x} ${midpoint.y}`;
    }

    const lastPoint = points[points.length - 1];
    data += ` Q ${lastPoint.x} ${lastPoint.y} ${lastPoint.x} ${lastPoint.y}`;
    return data;
};

const paths = [];
let currentPoints = [];
let hovering = false;
let iOfPath = -1;
let isEnclosed = enclose.checked;
let isFilled = fill.checked;
let strokeColor = color.value;
let boardName = "board.svg";

enclose.onchange = () => isEnclosed = enclose.checked;
fill.onchange = () => isFilled = fill.checked;
color.onchange = () => strokeColor = color.value;

board.onmouseenter = () => hovering = true;
board.onmouseleave = () => hovering = false;
board.onmousedown = e => {
    if (!hovering) return;
    iOfPath = paths.length;
    paths.push(newPath());
    board.appendChild(paths[iOfPath]);
    currentPoints = [{ x: e.offsetX, y: e.offsetY }];

    paths[iOfPath].setAttribute("stroke", strokeColor);
    paths[iOfPath].setAttribute("stroke-width", "5.75");
    paths[iOfPath].setAttribute("stroke-linecap", "round");
    paths[iOfPath].setAttribute("stroke-linejoin", "round");
    paths[iOfPath].setAttribute("fill", isFilled ? strokeColor : "none");
    paths[iOfPath].setAttribute("d", smoothPathData(currentPoints));
};

board.onmousemove = e => {
    if (!hovering || iOfPath === -1) return;
    currentPoints.push({ x: e.offsetX, y: e.offsetY });
    paths[iOfPath].setAttribute("d", smoothPathData(currentPoints));
}

board.onmouseup = () => {
    if (!hovering || iOfPath === -1) return;
    let oldPathIndex = iOfPath;
    iOfPath = -1;
    if (!isEnclosed) return;
    currentPoints.push(currentPoints[0]);
    paths[oldPathIndex].setAttribute("d", smoothPathData(currentPoints) + " Z");
};

undoBTN.onclick = () => {
    if (paths.length === 0) return;
    const lastPath = paths.pop();
    board.removeChild(lastPath);
    iOfPath = -1;
}

clearBTN.onclick = () => { while (paths.length > 0) undoBTN.onclick() };

window.addEventListener("keydown", e => {
    if (e.key !== "z" || !e.ctrlKey) return;
    if (paths.length > 0) undoBTN.onclick();
});

window.addEventListener("keydown", (e) => {
    if (
        e.key !== "Delete" ||
        !e.ctrlKey ||
        paths.length === 0
    ) return;
    e.preventDefault();
    clearBTN.onclick();
});

function saveBoard() {
    const exportedBoard = board.cloneNode(true);
    exportedBoard.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const width = board.getBoundingClientRect().width;
    const height = board.getBoundingClientRect().height;
    if (width > 0 && height > 0) {
        exportedBoard.setAttribute("width", String(width));
        exportedBoard.setAttribute("height", String(height));
        exportedBoard.setAttribute("viewBox", `0 0 ${width} ${height}`);
    }
    const svgData = new XMLSerializer().serializeToString(exportedBoard);
    const blob = new Blob([svgData], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = boardName || "board.svg";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
    }, 1000);
}

function svgLength(value) {
    const match = String(value || "").match(/[-+]?\d*\.?\d+(?:e[-+]?\d+)?/i);
    return match ? Number(match[0]) : 0;
}

function loadBoard() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".svg,image/svg+xml";

    input.onchange = () => {
        const file = input.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            boardName = file.name;
            const parsedDocument = new DOMParser().parseFromString(reader.result, "image/svg+xml");
            const svg = parsedDocument.documentElement;
            if (
                !svg ||
                svg.localName !== "svg" ||
                parsedDocument.querySelector("parsererror")
            ) {
                alert("The file is not a valid *.svg file.");
                return;
            }

            while (paths.length > 0) undoBTN.onclick();

            const importedGroup = document.createElementNS(
                "http://www.w3.org/2000/svg",
                "g"
            );

            for (const child of svg.childNodes) {
                if (
                    child.nodeType === Node.ELEMENT_NODE &&
                    !["metadata", "title", "desc", "script"].includes(child.localName)
                ) {
                    importedGroup.appendChild(window.document.importNode(child, true));
                }
            }

            const viewBox = (svg.getAttribute("viewBox") || "")
                .trim()
                .split(/[\s,]+/)
                .map(Number);
            const sourceWidth = viewBox.length === 4 ? viewBox[2] : svgLength(svg.getAttribute("width"));
            const sourceHeight = viewBox.length === 4 ? viewBox[3] : svgLength(svg.getAttribute("height"));
            const { width: boardWidth, height: boardHeight } = board.getBoundingClientRect();

            if (sourceWidth > 0 && sourceHeight > 0 && boardWidth > 0 && boardHeight > 0) {
                const scale = Math.min(boardWidth / sourceWidth, boardHeight / sourceHeight);
                const offsetX = (boardWidth - sourceWidth * scale) / 2;
                const offsetY = (boardHeight - sourceHeight * scale) / 2;
                const originX = viewBox.length === 4 ? viewBox[0] : 0;
                const originY = viewBox.length === 4 ? viewBox[1] : 0;
                importedGroup.setAttribute(
                    "transform",
                    `translate(${offsetX} ${offsetY}) scale(${scale}) translate(${-originX} ${-originY})`
                );
            }

            board.appendChild(importedGroup);
            paths.push(importedGroup);
            iOfPath = -1;
        };
        reader.onerror = () => alert("Could not read the *.svg file. Please try again.");
        reader.readAsText(file);
        interfaceSetting('none', 'none', 'block');
    };

    input.click();
}

importBoardBTN.onclick = loadBoard;
saveBoardBTN.onclick = saveBoard;

let noteName = "notebook.md";

function updateMarkdownPreview() {
    mdout.innerHTML = marked.parse(nbmd.value);
}

nbmd.addEventListener("input", updateMarkdownPreview);
updateMarkdownPreview();

function defButtons() {
    const IDs = "123BIPAS";
    const actions = ["\n# ", "\n## ", "\n### ", "**", "*", "![](https://...)", "\n- ", "\n---\n"];
    for (let i = 0; i < IDs.length; i++) {
        const element = document.getElementById(IDs[i]);
        element.onclick = () => {
            nbmd.value += actions[i];
            updateMarkdownPreview();
            nbmd.focus();
        };
    }
}

function clearNB() {
    markdown.value = '';
    mdout.innerHTML = '';
    nbmd.focus();
}

function newNB() {
    interfaceSetting('none', 'block', 'none');
    nbmd.value = "![](./assets/Images/logo.svg)&NewLine;# Welcome to the Boarder notebook editor&NewLine;- This editor uses the markdown sintax.&NewLine;- And the Marked.js lib (credits on that)"
        .replaceAll("&NewLine;", "\n");
    updateMarkdownPreview();
}

function saveMD() {
    const blob = new Blob([nbmd.value], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = noteName || "notebook.md";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
        a.remove();
        URL.revokeObjectURL(url);
    }, 1000);
}

function loadMD() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".md,text/markdown";

    input.onchange = () => {
        const file = input.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            noteName = file.name;
            nbmd.value = reader.result;
            updateMarkdownPreview();
        };
        reader.onerror = () => alert("Could not read the *.md file. Please try again.");
        reader.readAsText(file);
        interfaceSetting('none', 'block', 'none');
    };

    input.click();
}

defButtons();