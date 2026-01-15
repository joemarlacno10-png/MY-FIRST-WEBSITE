<script>
    // Get the modal element
    const modal = document.getElementById("composeModal");

    // Function to show the modal
    function openCompose() {
        modal.style.display = "block";
    }

    // Function to hide the modal
    function closeCompose() {
        modal.style.display = "none";
    }

    // Alert the user when "Send" is clicked
    function sendEmail() {
        alert("Email Sent! (In a real app, this would save to your database)");
        closeCompose();
    }

    // Connect the button to the function
    document.querySelector('.compose-btn').onclick = openCompose;
</script>