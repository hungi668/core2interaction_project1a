let quotes = [ 
  // Circular Ruins
  "He wanted to dream a man; he wanted to dream him in minute entirety and impose him on reality.",
  "This uninhabited, ruined temple suited him, for it is contained a minimum of visible world; the proximity of the workmen also suited him, for they took it upon themselves to provide for his frugal needs.",
  "The stranger dreamed that he was in the center of a circular amphitheater which was more or less the burnt temple; clouds of taciturn students filled the tiers of seats; the faces of the farthest ones hung at a distance of many centuries and as high as the stars, but their features were completely precise.",
  "The man lectured his pupils on anatomy, cosmography, and magic: the faces listened anxiously and tried to answer understandingly, as if they guessed the importance of that examination which would redeem one of them from his condition of empty illusion and interpolate him into the real world.",
  "He dreamed that it was warm, secret, about the size of a clenched fist, and of a garnet color within the penumbra of a human body as yet without face or sex; during fourteen lucid nights he dreampt of it with meticulous love.",
  "He dreamed an entire man--a young man, but who did not sit up or talk, who was unable to open his eyes. Night after night, the man dreamt him asleep.",
  "He dreamt it was alive, tremulous: it was not an atrocious bastard of a tiger and a colt, but at the same time these two firey creatures and also a bull, a rose, and a storm.",
  "Gradually, he began accustoming him to reality.",
  "With relief, with humiliation, with terror, he understood that he also was an illusion, that someone else was dreaming him.",

  // The Garden of Forking Paths
  "Century follows century, and things happen only in the present.",
  "Absurdly I held it and weighed it in my hand, to give myself courage.",
  "From my weakness I drew strength that never left me.",
  "Lost in these imaginary illusions I forgot my destiny - that of the hunted",
  "I leave to various future times, but not to all, my garden of forking paths.",

  //The Book of Sand
  "Don't  you want  to  know  something  of  my  past,  which  is  the future  awaiting  you?",
  "Maybe  the event  was  so  strange  I  chose  to  forget  it",
  "What's your  memory  like?",
  "The  meeting  was  real, but  the  other  man  was  dreaming  when  he  conversed with  me,  and  this  explains  how  he  was  able to  forget  me",
  "Words  are  symbols  that  assume  a  shared  memory"
];

let links = [
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",
  "reading1.html",

  "reading2.html",
  "reading2.html",
  "reading2.html",
  "reading2.html",
  "reading2.html",

  "reading3.html",
  "reading3.html",
  "reading3.html",
  "reading3.html",
  "reading3.html"
  
];

let container;
let placedBoxes = [];
let hue = 0;

function setup() {
  noCanvas();
  container = select('#quote-container');

  for (let i = 0; i < quotes.length; i++) {
    let quoteDiv = createDiv(quotes[i]);
    quoteDiv.class('quote');

    // random font size (em)
    let size = random(0.7, 0.9);
    quoteDiv.style('font-size', size + 'em');

    container.child(quoteDiv);

    // place without overlap
    placeQuote(quoteDiv);

    // fade in slowly
    setTimeout(function() {
      quoteDiv.addClass('show');
    }, i * 700);

    // click to go to link
    (function(index, div){
      div.mousePressed(function() {
        window.location.href = links[index];
      });
    })(i, quoteDiv);
  }
}

// basic placement without overlap
function placeQuote(quoteDiv) {
  let placed = false;

  while (!placed) {
    let x = random(20, windowWidth - 300);
    let y = random(20, windowHeight - 60);

    quoteDiv.position(x, y);

    let rect = quoteDiv.elt.getBoundingClientRect();
    placed = true;

    for (let j = 0; j < placedBoxes.length; j++) {
      let b = placedBoxes[j];
      if (rect.left < b.right &&
          rect.right > b.left &&
          rect.top < b.bottom &&
          rect.bottom > b.top) {
        placed = false;
        break;
      }
    }

    if (placed) {
      placedBoxes.push(rect);
    }
  }
}

// animate gradient background
function draw() {
  hue += 0.2;
  document.body.style.background = "linear-gradient(120deg, hsl(" + (hue % 360) + ", 40%, 15%), hsl(" + ((hue+40) % 360) + ", 40%, 20%), hsl(" + ((hue+80) % 360) + ", 40%, 25%))";
}
