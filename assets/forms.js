// Forms that hand over to WhatsApp: the visitor sends the message themselves, so the site stores nothing.
(function () {
  document.querySelectorAll('form[data-wa-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;
      var lines = [form.getAttribute('data-wa-intro') || 'Hello Shrey Wealth'];
      form.querySelectorAll('input[name], select[name], textarea[name]').forEach(function (field) {
        var value = String(field.value || '').trim();
        if (value) lines.push(field.name + ': ' + value);
      });
      window.open('https://wa.me/919825800245?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });
}());
