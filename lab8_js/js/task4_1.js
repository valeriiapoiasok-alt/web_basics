(function () {
  function maxSubarray(arr) {
    var best = arr[0];
    var current = arr[0];
    var start = 0;
    var bestStart = 0;
    var bestEnd = 0;

    for (var i = 1; i < arr.length; i++) {
      if (current < 0) {
        current = arr[i];  
        start = i;
      } else {
        current += arr[i];  
      }

      if (current > best) {
        best = current;
        bestStart = start;
        bestEnd = i;
      }
    }

    return { sum: best, subarray: arr.slice(bestStart, bestEnd + 1) };
  }

  var data = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
  var result = maxSubarray(data);

  document.body.innerHTML +=
    "<p>Завдання 7: масив " + JSON.stringify(data) + "</p>" +
    "<p>Максимальна сума: " + result.sum + "</p>" +
    "<p>Підмасив: " + JSON.stringify(result.subarray) + "</p>";
})();