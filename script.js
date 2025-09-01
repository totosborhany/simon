var gamePattern = [];
var userClickedPattern = [];
var buttonColours = ["red", "blue", "green", "yellow"];
var level = 0;
var gameon = false;
var isgameover = false;
var t = 0;
function nextSequence() {
  isgameover = false;
  userClickedPattern = []; // reset input for this round
  document.body.style.pointerEvents = "none";
  $("h1").text("Level " + level);
  level++;

  // Pick random colour
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];
  gamePattern.push(randomChosenColour);

  // Animate sequence with delay

  document.body.style.pointerEvents = "none";

  let r = gamePattern[gamePattern.length - 1];
  $("#" + r).css({
    "box-shadow": "0 0 20px white",
    "background-color": "grey",
  });
  setTimeout(function () {
    $("#" + r).css({
      "box-shadow": "none",
      "background-color": r,
    });
  }, 300);

  var audio = new Audio("./sounds/" + r + ".mp3");
  audio.play();

  document.body.style.pointerEvents = "auto";

  console.log("Game sequence:", gamePattern);
}

// Click handler (attach ONCE)
$("div[type='button']").click(function () {
  var clicked = $(this).attr("id");
  userClickedPattern.push(clicked);

  console.log("Pressed:", clicked);

  $("#" + clicked).css({
    "box-shadow": "0 0 20px white",
    "background-color": "grey",
  });
  setTimeout(function () {
    $("#" + clicked).css({
      "box-shadow": "none",
      "background-color": clicked,
    });
  }, 300);

  var audio = new Audio("./sounds/" + clicked + ".mp3");
  audio.play();

  // Check the latest answer
  checkAnswer(userClickedPattern.length - 1);
  $(this).removeClass("pressed");
});

function checkAnswer(currentIndex) {
  if (userClickedPattern[currentIndex] !== gamePattern[currentIndex]) {
    setTimeout($("body").addClass("game-over"), 1000);

    console.log("Wrong! At index:", currentIndex);
    document.body.style.pointerEvents = "none";
    $("h1").text("Game over press any key to start over");
    var audio = new Audio("./sounds/wrong.mp3");
    audio.play();
    isgameover = true;
    return;
  }

  // If correct so far
  if (userClickedPattern.length === gamePattern.length) {
    console.log("OK level " + level);
    setTimeout(nextSequence, 1000); // proceed to next level
  }
}

$(document).keydown(function (e) {
  if (e.key === "A" || e.key === "a") {
    if (!gameon) {
      gameon = true;
      nextSequence();
    } else if (isgameover) {
      level = 0;
      gamePattern = [];
      userClickedPattern = [];
      gameon = true;
      $("body").removeClass("game-over");
      isgameover = false;

      nextSequence();
    }
  } else {
    if (isgameover) {
      level = 0;
      gamePattern = [];
      userClickedPattern = [];
      gameon = true;
      $("body").removeClass("game-over");
      isgameover = false;
      nextSequence();
    }
  }
});
