(() => {
  'use strict'

  // Fetch all the forms with the class "needs-validation"
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and attach a submit listener
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      // If form is invalid, prevent submission
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      // Add Bootstrap class to show validation feedback
      form.classList.add('was-validated')
    }, false)
  })
})()
