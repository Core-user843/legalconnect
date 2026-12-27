/*
 * Public marketplace interactions.
 * Profile buttons intentionally use the selected database id, so a click
 * never shows a hard-coded lawyer profile.
 */
function viewLawyer(lawyerId) {
  window.location.assign("/lawyers/" + encodeURIComponent(lawyerId) + "/");
}

function selectService(select) {
  const fee = select.options[select.selectedIndex].dataset.fee || "0";
  const output = document.getElementById("selected-fee");
  if (output) output.textContent = "₹" + Number(fee).toLocaleString("en-IN");
}