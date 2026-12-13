(function () {
  function arrayDifference(a, b) {
    var rest = a.slice();   

    b.forEach(function (item) {
      var index = rest.indexOf(item);
      if (index !== -1) {
        rest.splice(index, 1);  
      }
    });

    return rest;
  }

  var first = [1, 2, 2, 3, 4];
  var second = [2, 4, 5];
  var diff = arrayDifference(first, second);

  document.body.innerHTML +=
    "<p>Завдання 9: " + JSON.stringify(first) + " − " + JSON.stringify(second) + "</p>" +
    "<p>Різниця: " + JSON.stringify(diff) + "</p>";
})();