     $(document).ready(function(){

    $(".menu-toggle").click(function(){
        $(".nav-links").slideToggle();
    });

    $("#scrollBtn").click(function(){
        $("html, body").animate({
            scrollTop: $(".features").offset().top
        }, 800);
    });

    $("#contactForm").submit(function(e){
        e.preventDefault();

        let name = $("#name").val();
        let email = $("#email").val();
        let message = $("#message").val();

        if(name === "" || email === "" || message === ""){
            $("#formMsg").text("Please fill all fields").css("color","red");
        } else {
            $("#formMsg").text("Message sent successfully!").css("color","green");
        }
    });

});
