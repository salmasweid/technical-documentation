const btns = document.getElementsByClassName('copy-btn');

Array.from(btns).forEach(btn => {
    btn.addEventListener('click', function() {
        // 'this' or event.target refers to the clicked button
        // Copy logic goes here
        const text = this.parentElement.querySelector('code').innerText;
        const icon = this.querySelector('i');

        try {
            navigator.clipboard.writeText(text);
            icon.classList.remove('fa-copy');
            icon.classList.add('fa-square-check');

            alert("Text Coppied!")
        }
        catch(error) {
            console.log(error);
            alert("Error!");
        }
    });
});
