document.addEventListener("keyup", checkKey);

function checkKey(evt) {
    const formElements = ["INPUT", "TEXTAREA", "SELECT", "OPTION"];

    const path = evt.composedPath();

    console.log(path2)

    const isFormElement = path.some(
        (el) => el?.tagName && formElements.includes(el.tagName)
    );

    if (isFormElement) {
        console.log("ignore me!");
    } else {
      // call our funtion here
      // set a timeout for our funtion 
        console.log("do something!");
        console.log(evt);
    }
}
