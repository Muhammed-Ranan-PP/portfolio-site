function sendMail() {

    const templateParams = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
        time: new Date().toLocaleString()
    };

    emailjs.send(
        "service_3qdob6l",
        "template_fk6u5hc",
        templateParams
    )
    .then(() => {
        alert("Email sent successfully!!");
    })
    .catch((error) => {
        console.log("ERROR:", error);
        alert(error.text || JSON.stringify(error));
    });

}
