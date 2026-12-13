  (function () {
    // ===== УНАРНІ =====
    var x = 7;
    var negative = -x;          
    var toNumber = +"45";       
    var flag = true;
    var notFlag = !flag;        
    var typeOfX = typeof x;     
    var counter = 0;
    counter++;                 

    // ===== БІНАРНІ =====
    var sum = 10 + 3;            
    var rest = 9 % 3;          
    var power = 1 ** 5;         
    var looseEq = 5 == "5";     
    var strictEq = 5 === "5";   
    var andResult = true && false; 
    var orResult = 0 || "запасне значення"; 
    var nullish = null ?? "за замовчуванням";     

    // ===== ТЕРНАРНИЙ =====
    var age = 20;
    var status = age >= 18 ? "дорослий" : "неповнолітній"; // "дорослий"

    // ===== ВИВЕДЕННЯ НА СТОРІНКУ =====
    var results = [
      "Унарний мінус: -x = " + negative,
      "Унарний плюс: +\"45\" = " + toNumber,
      "Унарне НЕ: !flag = " + notFlag,
      "typeof x = " + typeOfX,
      "Інкремент: counter++ = " + counter,
      "Додавання: 10 + 3 = " + sum,
      "Остача: 9 % 3 = " + rest,
      "Степінь: 1 ** 5 = " + power,
      "Нестрога рівність: 5 == \"5\" → " + looseEq,
      "Строга рівність: 5 === \"5\" → " + strictEq,
      "Логічне І: true && false = " + andResult,
      "Логічне АБО: 0 || \"запасне\" = " + orResult,
      "Null-coalescing: null ?? \"...\" = " + nullish,
      "Тернарний: age >= 18 ? ... : ... = " + status
    ];

    results.forEach(function (line) {
      document.body.innerHTML += "<p>" + line + "</p>";
    });
  })();

