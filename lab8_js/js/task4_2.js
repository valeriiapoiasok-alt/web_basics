(function () {
  function addStrings(a, b) {
    var i = a.length - 1;
    var j = b.length - 1;
    var carry = 0;
    var result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
      var sum = carry;

      if (i >= 0) {
        sum += Number(a[i]);
        i--;
      }
      if (j >= 0) {
        sum += Number(b[j]);
        j--;
      }

      result = String(sum % 10) + result;
      carry = Math.floor(sum / 10);
    }

    return result;
  }

  var num1 = "99999999999999999999999999";
  var num2 = "1";
  var total = addStrings(num1, num2);

  document.body.innerHTML +=
    "<p>Завдання 8: " + num1 + " + " + num2 + "</p>" +
    "<p>Результат: " + total + "</p>";
})();