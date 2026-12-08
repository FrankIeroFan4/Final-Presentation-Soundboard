//

// jQuery returns a collection; [0] gets the audio element itself.
let sound = $("#sound")[0];

// .click(...) runs this function when Play is clicked.
$("#play-button1").click(function () {

    if(sunglasses.duration > 0 && !sunglasses.paused){
        sunglasses.pause()
     }
else { sunglasses.play()}
    //sound.play(); // Start or resume from the current position.
});

$("#play-button2").click(function () {

    if(marvel.duration > 0 && !marvel.paused){
        marvel.pause()
     }
else { marvel.play()}
    //sound.play(); // Start or resume from the current position.
});

$("#play-button3").click(function () {

    if(barbershop.duration > 0 && !barbershop.paused){
        barbershop.pause()
        }
else { barbershop.play()}

 });

$("#play-button4").click(function () {

    if(spongebob.duration > 0 && !spongebob.paused){
        spongebob.pause()
        }
else { spongebob.play()}

 });

 $("#play-button5").click(function () {

    if(heaven.duration > 0 && !heaven.paused){
        heaven.pause()
        }
else { heaven.play()}

});

$("#play-button6").click(function () {

    if(alarm.duration > 0 && !alarm.paused){
        alarm.pause()
        }
else { alarm.play()}
});

$("#play-button7").click(function () {

    if(moz.duration > 0 && !moz.paused){
        moz.pause()
        }
else { moz.play()}
});

$("#play-button8").click(function () {

    if(foid.duration > 0 && !foid.paused){
        foid.pause()
        }
else { foid.play()}
});

$("#play-button9").click(function () {

    if(johnpork.duration > 0 && !johnpork.paused){
        johnpork.pause()
        }
else { johnpork.play()}
});

$("#play-button10").click(function () {

    if(bang.duration > 0 && !bang.paused){
        bang.pause()
        }
else { bang.play()}
});

$("#play-button11").click(function () {

    if(stairway.duration > 0 && !stairway.paused){
        stairway.pause()
        }
else { stairway.play()}

});

$("#play-button12").click(function () {

    if(aminor.duration > 0 && !aminor.paused){
        aminor.pause()
        }
else { aminor.play()}

});


// These events report the audio's state, not just a button click.
$("#sunglasses").on("playing", function () {
    $("#status").text("Playing.");
});
$("#sound").on("pause", function () {
    $("#status").text("Not playing.");
});
$("#sound").on("ended", function () {
    $("#status").text("Finished.");
});
