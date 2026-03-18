document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation
    document.querySelector('.btn-primary').addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector('#modulo1').scrollIntoView({ behavior: 'smooth' });
    });

    // Simple interaction tracker
    const checkboxes = document.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                checkbox.parentElement.style.opacity = '0.6';
                checkbox.parentElement.style.textDecoration = 'line-through';
            } else {
                checkbox.parentElement.style.opacity = '1';
                checkbox.parentElement.style.textDecoration = 'none';
            }
        });
    });

    // Reveal animation on scroll
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.module').forEach(el => observer.observe(el));

    // File upload feedback
    const setupFileUpload = (inputId, nameId) => {
        const input = document.getElementById(inputId);
        const nameDisplay = document.getElementById(nameId);

        input.addEventListener('change', () => {
            if (input.files.length > 0) {
                nameDisplay.textContent = `Archivo: ${input.files[0].name}`;
                nameDisplay.style.color = 'var(--secondary)';
            } else {
                nameDisplay.textContent = 'No se ha seleccionado archivo';
                nameDisplay.style.color = '#64748B';
            }
        });
    };

    setupFileUpload('upload-letter', 'letter-name');
    setupFileUpload('upload-cv', 'cv-name');

    // Helper to convert file to Base64
    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result.split(',')[1]);
            reader.onerror = (error) => reject(error);
        });
    };

    // Configuration for Google Apps Script URL
    const GAS_URL = 'https://script.google.com/macros/s/AKfycbyz1yBhWojOyoju1kR2BKzvbddytx7yAoQHDi2dxT1iredPE5Lv5nZMvSpNPq1TLG92/exec'; 

    const submitBtn = document.getElementById('submit-motivation');
    const motivationText = document.getElementById('motivation-text');
    const submissionMsg = document.getElementById('submission-msg');

        // Submission logic for Google Drive
        submitBtn.addEventListener('click', async () => {
            const letterInput = document.getElementById('upload-letter');
            const cvInput = document.getElementById('upload-cv');
            const motivationValue = motivationText.value.trim();

            if (motivationValue === '') {
                alert('Por favor, ingresa tu motivación antes de enviar.');
                return;
            }

            if (GAS_URL === 'ESCRIBE_AQUI_TU_URL_DE_APPS_SCRIPT') {
                alert('Configuración necesaria: Debes pegar la URL de tu Google Apps Script en script.js para que el envío funcione.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Subiendo a Drive...';

            try {
                const data = {
                    motivation: motivationValue,
                    cv: cvInput.files.length > 0 ? {
                        name: cvInput.files[0].name,
                        data: await fileToBase64(cvInput.files[0])
                    } : null,
                    letter: letterInput.files.length > 0 ? {
                        name: letterInput.files[0].name,
                        data: await fileToBase64(letterInput.files[0])
                    } : null
                };

                const response = await fetch(GAS_URL, {
                    method: 'POST',
                    mode: 'no-cors', // Apps Script requires no-cors for simple POSTs
                    headers: {
                    'Content-Type': 'text/plain'
                },
                    body: JSON.stringify(data)
            });

    // Since mode is no-cors, we can't read the response body, 
    // but we can assume success if no error was thrown.
    submissionMsg.textContent = '¡Postulación enviada con éxito a Google Drive!';
    submissionMsg.classList.remove('hidden');
    submitBtn.textContent = '¡Enviado!';

    setTimeout(() => {
        submissionMsg.classList.add('hidden');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Postulación';
        motivationText.value = '';
    }, 5000);

} catch (error) {
    console.error('Error al subir:', error);
    alert('Hubo un error al subir los archivos. Revisa la consola para más detalles.');
    submitBtn.disabled = false;
    submitBtn.textContent = 'Reintentar Envío';
}
    });
});
