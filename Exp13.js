let selectedType = "";
let fieldCount = 0;
function selectType(type) {
  selectedType = type;
}
function addField() {

  if (!selectedType) {
    alert("Select field type first");
    return;
  }
  const label = document.getElementById("labelInput").value;
  const options = document.getElementById("optionInput").value;
  fieldCount++;
  const form = document.getElementById("previewForm");

  const div = document.createElement("div");
  div.className = "field";
  div.id = "field" + fieldCount;

  const lbl = document.createElement("label");
  lbl.innerText = label || ("Field " + fieldCount);

  div.appendChild(lbl);
  div.appendChild(document.createElement("br"));

  if (selectedType === "textarea") {
    let textarea = document.createElement("textarea");
    div.appendChild(textarea);
  }

  else if (selectedType === "radio" || selectedType === "checkbox") {

    let opts = options.split(",");

    opts.forEach(opt => {
      let input = document.createElement("input");
      input.type = selectedType;
      input.name = "group" + fieldCount;

      div.appendChild(input);
      div.appendChild(document.createTextNode(opt));
      div.appendChild(document.createElement("br"));
    });
  }

  else {
    let input = document.createElement("input");

    if (selectedType === "phone")
      input.type = "tel";
    else
      input.type = selectedType;

    div.appendChild(input);
  }

  let del = document.createElement("button");
  del.innerText = "Delete";
  del.type = "button";
  del.className = "deleteBtn";
  del.onclick = () => div.remove();

  div.appendChild(del);

  form.appendChild(div);

  document.getElementById("labelInput").value = "";
  document.getElementById("optionInput").value = "";
}

function generateForm() {
  const preview = document.getElementById("previewForm");
  const final = document.getElementById("finalForm");

  final.innerHTML =
    "<form>" + preview.innerHTML + "<br><button type='submit'>Submit</button></form>";
}
