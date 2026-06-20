(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      const textareas = form.querySelectorAll('textarea');
      textareas.forEach(textarea => {
        if (textarea.hasAttribute('required')) {
          if (textarea.value.trim() === '') {
            textarea.setCustomValidity('Invalid');
          } else {
            textarea.setCustomValidity('');
          }
        }
      });
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();