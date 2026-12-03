const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

const contactForm = document.querySelector('form');
if (contactForm) {
    const submitBtn = contactForm.querySelector('input[type="submit"]');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // Prevents the page from getting stuck or reloading

        submitBtn.value = 'Sending...';
        submitBtn.disabled = true;

        // Converts your form URL to FormSubmit's AJAX endpoint
        const ajaxUrl = contactForm.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');
        const formData = new FormData(contactForm);

        try {
            const response = await fetch(ajaxUrl, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                submitBtn.value = 'Message Sent!';
                contactForm.reset(); // Clears all the text boxes
                
                // Returns button to normal after 3 seconds
                setTimeout(() => {
                    submitBtn.value = 'Send Message';
                    submitBtn.disabled = false;
                }, 3000);
            } else {
                submitBtn.value = 'Failed. Try Again';
                submitBtn.disabled = false;
            }
        } catch (error) {
            submitBtn.value = 'Error. Try Again';
            submitBtn.disabled = false;
        }
    });
}