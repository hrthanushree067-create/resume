$(document).ready(function () {
    $("h2").css("color", "#1a73e8");

    $("#fadeBtn").click(function () {
        $(".container").fadeToggle(800);
    });
});