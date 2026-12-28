"use strict";
const $ = (selector) => document.querySelector(selector);
function add(name = "", credits = "", points = "") {
  const row = document.createElement("div");
  row.className = "g";
  row.innerHTML =
    '<label>Subject<input placeholder="Optional"></label><label>Credits<input type="number" step="any"></label><label>Grade<input type="text" maxlength="16"></label><button aria-label="Remove subject" class="alt">×</button>';
  row
    .querySelectorAll("input")
    .forEach((el, i) => (el.value = [name, credits, points][i]));
  row.querySelector("button").onclick = () => {
    row.remove();
    update();
  };
  $("#rows").append(row);
}
function update() {
  $("#formula").textContent = "";
  $("#needed").textContent = "";
  try {
    const rows = Array.from(document.querySelectorAll(".g"), (r) => ({
      credits: r.children[1].querySelector("input").value,
      points: grade(
        r.children[2].querySelector("input").value,
        $("#mapping").value,
        +$("#scale").value,
      ),
    }));
    const { sgpa, credits, weighted, cgpa } = compute(
      rows,
      +$("#scale").value,
      $("#prior").value,
      $("#average").value,
    );
    $("#result").textContent =
      "SGPA  " +
      sgpa.toFixed(2) +
      (cgpa === null ? "" : "     CGPA  " + cgpa.toFixed(2));
    $("#formula").textContent =
      +weighted.toFixed(5) +
      " weighted points ÷ " +
      +credits.toFixed(5) +
      " credits";
    if ($("#target").value !== "" || $("#next").value !== "") {
      try {
        const total = credits + Number($("#prior").value);
        const need = requiredPoints(
          cgpa ?? sgpa,
          total,
          $("#target").value,
          $("#next").value,
          +$("#scale").value,
        );
        $("#needed").textContent =
          need === null
            ? "This target exceeds the scale for the planned credits."
            : "Minimum next SGPA at two decimals: " + need.toFixed(2);
      } catch (e) {
        $("#needed").textContent = e.message;
      }
    }
  } catch (e) {
    $("#result").textContent = e.message;
  }
}
function clear() {
  $("#terms").replaceChildren();
  $("#history").open = false;
  $("#historyStatus").textContent = "";
  $("#rows").replaceChildren();
  $("#mapping").value = "";
  $("#next").value = $("#target").value = "";
  $("#prior").value = $("#average").value = "";
  $("#scale").value = "10";
}
$("#demo").onclick = () => {
  if (
    Array.from(document.querySelectorAll("input")).some((i) => i.value) &&
    !confirm("Replace your grades with an example?")
  )
    return;
  clear();
  add("Mechanics", 4, 9);
  add("Workshop", 2, 6);
  $("#target").value = "8.5";
  $("#next").value = "6";
  $("#plan").open = true;
  update();
};
$("#reset").onclick = () => {
  clear();
  add();
  update();
};
$("#add").onclick = () => {
  add();
  $("#rows").lastChild.querySelector("input").focus();
  update();
};
document.addEventListener("input", update);
add();
update();
function addSemester() {
  const div = document.createElement("div");
  div.className = "row";
  div.innerHTML =
    '<label>Credits<input type="number" min="0" step="any"></label><label>SGPA<input type="number" min="0" step="any"></label><button class="alt">Remove</button>';
  div.querySelector("button").onclick = () => {
    div.remove();
    $("#historyStatus").textContent = "Apply again to update prior grades.";
  };
  div.oninput = () => {
    $("#historyStatus").textContent = "Apply again to update prior grades.";
  };
  $("#terms").append(div);
}
$("#history").ontoggle = () => {
  if ($("#history").open && !$("#terms").children.length) {
    addSemester();
    addSemester();
  }
};
$("#term").onclick = addSemester;
$("#use").onclick = () => {
  try {
    const terms = Array.from($("#terms").children, (term) => {
      const [c, g] = term.querySelectorAll("input");
      return { credits: c.value, sgpa: g.value };
    });
    if (!terms.length) throw Error("Add a completed semester.");
    const { average, credits } = combineTerms(terms, Number($("#scale").value));
    $("#prior").value = credits;
    $("#average").value = average;
    $("#historyStatus").textContent =
      credits + " credits applied at " + average.toFixed(3) + " CGPA.";
    update();
  } catch (e) {
    $("#historyStatus").textContent = e.message;
  }
};
