function getImage(filename, {width = undefined, height = undefined} = {}) {
    const HTML_RelativeRoute = new URL(filename, import.meta.url);
    const imported = new Image(width, height);
    imported.src = HTML_RelativeRoute;
    return imported;
}

function pseudoDiv(parent) {
    const divElem = document.createElement("div");
    divElem.classList.add("pseudo-div");
    parent.append(divElem);
    return divElem;
}

(function() {
    const CSSLink = document.createElement("link");
    CSSLink.rel = "stylesheet";
    CSSLink.href = new URL(".css", import.meta.url);
    document.head.appendChild(CSSLink);
})();

const buttons = document.querySelectorAll("button");
buttons.forEach(async function(el) {
    const pseudo = pseudoDiv(el);
    const snow = el.dataset.snow !== undefined;
    const left = getImage(`l-side-elem${snow ? "-dark" : ""}.svg`);
    const center = getImage(`c-side-elem${snow ? "-dark" : ""}.svg`);
    const right = getImage(`r-side-elem${snow ? "-dark" : ""}.svg`);

    await Promise.all([left.decode(), center.decode(), right.decode()]);

    const availableWidth =
        el.getBoundingClientRect().width - left.naturalWidth - right.naturalWidth;
    const count = Math.ceil(Math.max(0, availableWidth) / center.naturalWidth);

    pseudo.append(left);

    for (let i = 0; i < count; i++) {
        pseudo.append(center.cloneNode());
    }

    pseudo.append(right);
});

const progresses = document.querySelectorAll("progress");

progresses.forEach(function (progress) {
    const wrapper = document.createElement("span");
    wrapper.classList.add("progress-wrapper");
    progress.before(wrapper);
    wrapper.append(progress);

    const pseudo = pseudoDiv(wrapper);

    const leftCap = getImage("l-side-elem.svg");
    const leftSnowCap = getImage("l-side-elem-dark.svg");
    const leftSegment = getImage("c-side-elem.svg");

    const centreSegment = getImage("gradial-c-side-elem-hl.svg");

    const rightSegment = getImage("c-side-elem-dark.svg");
    const rightColourCap = getImage("r-side-elem.svg");
    const rightCap = getImage("r-side-elem-dark.svg");

    const lhlSegment = getImage("gradial-c-side-elem-lhl.svg");
    const hlhSegment = getImage("gradial-c-side-elem-hlh.svg");

    const totalSegments = 203;

    // Sin atributo value, el progreso es indeterminado.
    if (!progress.hasAttribute("value")) {
        let lapSide = false;

        function renderIndeterminateProgress() {
            pseudo.replaceChildren();

            pseudo.append(lapSide ? leftCap : leftSnowCap);

            for (let i = 0; i < 24; i++) {
                const segment = lapSide ? hlhSegment : lhlSegment;
                pseudo.append(segment.cloneNode());
            }

            pseudo.append(lapSide ? rightColourCap : rightCap);

            lapSide = !lapSide;
        }

        renderIndeterminateProgress();
        setInterval(renderIndeterminateProgress, 500);

        return;
    }

    const max = progress.max > 0 ? progress.max : 1;
    const value = Math.min(Math.max(progress.value, 0), max);
    const ratio = value / max;
    const filledSegments = Math.round(ratio * totalSegments);

    pseudo.replaceChildren();
    pseudo.append(leftCap);

    for (let i = 0; i < filledSegments; i++) {
        pseudo.append(leftSegment.cloneNode());
    }

    pseudo.append(centreSegment);

    for (let i = filledSegments; i < totalSegments; i++) {
        pseudo.append(rightSegment.cloneNode());
    }

    pseudo.append(rightCap);
});

const selectors = document.querySelectorAll("select");

selectors.forEach(function (el) {
    const wrapper = document.createElement("span");
    wrapper.classList.add("select-wrapper");

    el.replaceWith(wrapper);
    wrapper.append(el);
});