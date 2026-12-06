(function () {
  var button = document.getElementById('copy-phone');
  if (!button) return;

  button.addEventListener('click', function () {
    var number = '+5537988141467';

    function show(text) {
      button.textContent = text;
      setTimeout(function () { button.textContent = 'Copiar'; }, 1800);
    }

    function selectNumber() {
      var range = document.createRange();
      range.selectNodeContents(document.getElementById('phone'));
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      show('Selecionado');
    }

    try {
      navigator.clipboard.writeText(number).then(function () { show('Copiado'); }, selectNumber);
    } catch (err) {
      selectNumber();
    }
  });
})();
