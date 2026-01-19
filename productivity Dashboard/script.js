let allElems = document.querySelectorAll(".allElems");
let singleElem = document.querySelectorAll(".elem");
let fullElems = document.querySelectorAll(".fullElem");
let closeBtn = document.querySelectorAll(".ClosebtnWindow");
function openElem() {
  singleElem.forEach(function (elem) {
    // console.log(singleElem);

    elem.addEventListener("click", function () {
      console.log(elem.id);
      fullElems[elem.id].style.display = "block";
    });
  });
}

openElem();

fullElems.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    fullElems[index].style.display = "none";
  });
});
