let reached = false;
document.addEventListener("keyup", (e) => {
    if (e.key === "/") {
        reached = false;
        checkKey(e);
    }
});

function checkKey(evt) {
    const formElements = ["INPUT", "TEXTAREA", "SELECT", "OPTION"];

    const path = evt.composedPath();

    const isFormElement = path.some(
        (el) => el?.tagName && formElements.includes(el.tagName)
    );

    if (isFormElement) {
        // console.log("ignore me!");
    } else {
        // call our funtion here
        for (const el of arr) {
            itterate(el);
            if (reached) break; // stop once found
        }
    }
}

const classList = document.querySelectorAll('[class*="search"]');
const buttonList = document.querySelectorAll('button[class$="button"]');
const inputList = document.querySelectorAll('input[type="search"]');
const idList = document.querySelectorAll('[id*="search"]');

const arr = [...classList, ...buttonList, ...inputList, ...idList];
// Always can't rely on the first input - pass whole array and work on that

const reqEle = arr[0] === null ? null : arr[0];
const list = Array.from(reqEle);

// Also the found out input or button needs to have a search keyword in them
// Known places to check for "search" keyword
// 1. placeholder
// 2. class
// 3. id

// Not all times the answer is in the last childNode - use OR

function itterate(reqEle) {
    // Debug
    // console.log("called");

    if (reached) {
        return;
    }

    if (hasSearchKeyword(reqEle) || reqEle.childElementCount === 0) {
        if (reqEle.tagName === "INPUT") {
            ifInput(reqEle);
        } else if (reqEle.tagName === "BUTTON") {
            ifButton(reqEle);
        }
        return;
    }

    const list = Array.from(reqEle);
    for (let i = 0; i < list.length; i++) {
        itterate(list[i]);
    }
}

function activateInput(reqEle) {
    if (!reqEle || !("value" in reqEle)) return;

    // Simulate real user click
    reqEle.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
    reqEle.dispatchEvent(new MouseEvent("mouseup", { bubbles: true }));
    reqEle.dispatchEvent(new MouseEvent("click", { bubbles: true }));

    // Focus the input
    reqEle.focus();

    // Ensure caret is visible
    if (reqEle.setSelectionRange) {
        const len = reqEle.value.length;
        reqEle.setSelectionRange(len, len);
    }
}

const event = new MouseEvent("click", {
    bubbles: true, // Allows the event to bubble up the DOM tree
    cancelable: true, // Allows the event's default action to be prevented
    clientX: 100, // Optional: X coordinate of the mouse pointer
    clientY: 200, // Optional: Y coordinate of the mouse pointer
});

function ifInput(reqEle, text = "") {
    if (!reqEle || !("value" in reqEle)) return;
    reached = true;

    // Debug
    // console.log("reached input", reqEle);

    reqEle.focus();

    const setter = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(reqEle),
        "value"
    )?.set;

    setter?.call(reqEle, text);

    // the solution
    reqEle.dispatchEvent(new Event("input", { bubbles: true }));

    // Case 2: Input is shadowRoot
    if (reqEle.shadowRoot) {
        console.log("entered here");

        reqEle.shadowRoot.dispatchEvent(new Event("input", { bubbles: true }));
        return;
    }

    return;
}

function ifButton(reqEle) {
    if (!reqEle) return;
    reached = true;

    // Debug
    // console.log("reached button", reqEle);

    // Case 1: reqEle itself is clickable
    if (
        reqEle instanceof HTMLButtonElement ||
        reqEle.getAttribute?.("role") === "button"
    ) {
        reqEle.click();
        // reqEle.dispatchEvent(event);
        return;
    }

    // Case 2: Shadow DOM button
    if (reqEle.shadowRoot) {
        reqEle.shadowRoot.querySelector("button")?.click();
        return;
    }

    // Case 3: Normal DOM child button
    reqEle.querySelector?.("button")?.click();
}

// Searches for keyword containing "search"
function hasSearchKeyword(el) {
    if (!(el instanceof Element)) return false;

    const regex = /(search|find)/i;

    return (
        regex.test(el.className || "") ||
        regex.test(el.id || "") ||
        regex.test(el.getAttribute("placeholder") || "") ||
        regex.test(el.getAttribute("title") || "") ||
        regex.test(el.getAttribute("name") || "")
    );
}
