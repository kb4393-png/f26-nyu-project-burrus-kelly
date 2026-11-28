const container = document.getElementById('education-resources');

//Arrays for different music education tiles, each explaining a different aspect of reading sheet music.//

const educationItems = [
  {
    term: "Crescendo",
    description: "A crescendo, meaning a gradual increase in volume, is often represented by this symbol. Many people call it a hairpin, due to its slight resemblance to one.",
    imageUrl: "images/crescendo.png",
    imageAlt: "Sheet music closeup depicting a crescendo symbol going from volume levels mezzo-piano to mezzo-forte, located above a measure.",
    //Adding category for filter system
    Category:"outside"
  },
  {
    term: "Dotted Note",
    description: "You might wonder why some notes, regardless of whether they're quarter, half, etc, come with a small dot to their right side. This dot, called an \"augmentation dot\", indicates that the duration of that note will be extended by 50% of its original duration. For example, a normal quarter note is comprised of two eighth notes - but a dotted quarter note would be comprised of three eighth notes.",
    imageUrl: "images/dottednote.png",
    imageAlt: "Sheet music closeup depicting a dotted quarter note in a measure.",
    //Adding category for filter system
    Category:"inside"
  },

  {
    term: "Fermata",
    description: "If you see a symbol that looks sort of like an eyeball over a note or a rest, that's a fermata looking back at you! A fermata indicates that whatever note or rest it sits above should be held for longer than its intended duration. Its eyeball-esque appearance should be a good reminder - LOOK UP at your conductor for a cue as to how long to hold it!",
    imageUrl: "images/fermata.png",
    imageAlt: "Sheet music closeup depicting a fermata symbol directly above a whole note in an isolated measure.",
    //Adding category for filter system
    Category:"outside"
  },
  {
    term: "Glissando",
    description: "A glissando is often a straight or wiggly line between two notes, that tells you to glide from one note or pitch to the next. The intensity or amount of glide between the two notes often depends on how far apart the two notes are.",
    imageUrl: "images/glissando.png",
    imageAlt: "Sheet music closeup depicting glissando going up from one half note \(A\) to another half note \(B\)",
    //Adding category for filter system
    Category:"inside"
  },
  {
    term: "Important Staff Markings",
    description: "At the beginning of each line of music, you can find the clef that you're reading (usually treble or bass), the key signature that the measures are to be sung or played in (represented by sharps or flats), and the time signature. The time signature is comprised of two numbers stacked on top of each other - the top number representing how many beats are in one measure, and the bottom representing which note gets the beat.",
    imageUrl: "images/staff.png",
    imageAlt: "Sheet music closeup depicting a time signature of 4/4, key signature of D major, and a tempo marking indicating that one quarter note equals 120bpm.",
    //Adding category for filter system
    Category:"other"
  }];

//selected category defaults to all
let selectedCategory = "all";
//searchText starts with nothing
let searchText = "";
const allButton = document.getElementById("all");
const outsideButton = document.getElementById("outsidestaff");
const insideButton = document.getElementById("insidestaff");
const otherButton = document.getElementById("other");
const dataFilter = document.getElementById("data-filter");
const showing = document.getElementById("showing");
const searchInput = document.getElementById("search");
const menu = document.getElementById("menu");
const navLinks = document.getElementById("nav-links");

menu.addEventListener("click", () => {
  navLinks.classList.toggle("is-hidden");
});

//selecting a given filter button changes the selected category to the button's corresponding category
allButton.addEventListener("click", () => {
  selectedCategory = "all";
  render();
});

outsideButton.addEventListener("click", () => {
  selectedCategory = "outside";
  render();
});

insideButton.addEventListener("click", () => {
  selectedCategory = "inside";
  render();
});

otherButton.addEventListener("click", () => {
  selectedCategory = "other";
  render();
});
//add event listener to listen for inputted text in search bar
searchInput.addEventListener("input", (event) => {
  searchText = event.target.value;
  render();
});

// Does the search input match the text in the card's title or description? Returns true or false
function searchMatch(educationItem) {
  const text = (educationItem.term + " " + educationItem.description).toLowerCase();
  return text.includes(searchText.trim().toLowerCase());
}

//Render: clears the box of all items and draws the education cards based on the selected category. It also draws the highlighted/selected button corresponding to the selected category, and displays the count of cards shown at any given time.
function render() {
  // Clears old items
  container.innerHTML = "";
  // Loops over array
  let shown = 0;

  educationItems.forEach(function(educationItem){
  
  //If the selectedCategory is equal to "all" or a given category included in the educationItem card, AND the search input matches a word in educationItem.
  if ((selectedCategory === "all" || educationItem.Category === selectedCategory) && searchMatch(educationItem)) {
    const educationItemDiv = document.createElement('div');
    const term = document.createElement('h2');
    const description = document.createElement('p');
    const image = document.createElement("img");

    educationItemDiv.classList.add('item');

    term.textContent = educationItem.term;
    image.src = educationItem.imageUrl;
    image.alt = educationItem.imageAlt;
    description.textContent = educationItem.description;

    educationItemDiv.appendChild(term);
    educationItemDiv.appendChild(image);
    educationItemDiv.appendChild(description);
    container.appendChild(educationItemDiv);

//updates the number of tiles shown
    shown = shown + 1;
    }
  });

  if (shown === 0) {
  // draw a message that tells the user what to do next
  const empty = document.createElement("p");
  empty.classList.add("empty");
  empty.textContent = "Oops! Nothing here. Try another search or browse through the categories.";
  container.appendChild(empty);
  }

  //introduces the text showing how many items are displayed
  showing.textContent = "Showing " + shown + " of " + educationItems.length + " terms.";
  
  //brings back the color-highlighted buttons when item is selected that I previously had.
  if (selectedCategory === "all") {
    allButton.classList.add("is-selected");
  }
  else {
    allButton.classList.remove("is-selected");
  }
  if (selectedCategory === "inside") {
    insideButton.classList.add("is-selected");
  }
  else {
    insideButton.classList.remove("is-selected");
  }
  if (selectedCategory === "outside") {
    outsideButton.classList.add("is-selected");
  }
  else {
    outsideButton.classList.remove("is-selected");
  }
  if (selectedCategory === "other") {
    otherButton.classList.add("is-selected");
  }
  else {
    otherButton.classList.remove("is-selected");
  }
  };

render();