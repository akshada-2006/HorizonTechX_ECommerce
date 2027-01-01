document.addEventListener("DOMContentLoaded", function() {

    const removeLinks = document.querySelectorAll(".remove-item");

    removeLinks.forEach(function(link) {

        link.addEventListener("click", function(event) {

            let confirmRemove = confirm(
                "Are you sure you want to remove this product?"
            );

            if (!confirmRemove) {
                event.preventDefault();
            }

        });

    });

});