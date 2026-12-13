(function () {

    var a = 1;
    function b(){
        a = 10;
        return;
    }

    b();
    document.body.innerHTML += "<p>Завдання 4: " + a + "</p>";;

})();