(function () {
  var line1 = "Нехай завжди буде сонце,";
  var line2 = "Нехай завжди буде небо,";
  var line3 = "Нехай завжди буде мама,";
  var line4 = "Нехай завжди буду я.";
  
  var poem = line1.concat("<br>", line2, "<br>", line3, "<br>", line4);

  document.body.innerHTML += "<p>" + poem + "</p>";
})();