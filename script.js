(function () {
    'use strict';

    const typeSelect = document.querySelector('select[name="type_val"]');
    if (!typeSelect) return;

    const manageableElements = Array.from(document.querySelectorAll('input[name], select[name]'))
        .filter(el => el !== typeSelect);


    function updateElementsVisibility(currentTargetValue) {
        const targetSubstr = currentTargetValue.trim();

        manageableElements.forEach(element => {
            const nameAttr = element.name;

            const container = element.closest('p') || element;

            if (targetSubstr && nameAttr.includes(targetSubstr)) {
                container.style.display = '';
            } else {
                container.style.display = 'none';
            }
        });
    }

    typeSelect.addEventListener('change', (event) => {
        updateElementsVisibility(event.target.value);
    });

    updateElementsVisibility(typeSelect.value);
})();