const navbar = document.getElementById('navbar')


//maybe upload it from a json?
const messages = [
    { text: "A distorted reality is now a necessity to be free.", url: "https://example.com/one" },
    { text: "Microphones in 2020.", url: "https://example.com/one" },
    { text: "Jusqu'ici tout va bien", url: "https://example.com/one" },
    { text: "Intimate Distance.", url: "https://example.com/one" }

];


var index = Math.floor(Math.random() * messages.length); //takes a random number, that's our indexe's number
console.log("the chosen index is:", index);


try { //if there is an exception it does not crash, try...catch
    
  const stored = localStorage.getItem("lastMessage"); //takes the last stored message, as a string i suppose. if first visit, returns null
  
  console.log("the stored (last) index is:", stored);

    if (messages.length > 1 && stored !== null) { //only if the array is longer then one, otherwise it would spin forever
      while(Number(stored) == index){ //spins untill the index is different from the last index
        index = Math.floor(Math.random() * (messages.length));
    }
  }
  localStorage.setItem("lastMessage", index); //it chose the index, it has to be inside here for errors form no access
} catch (e) {
    // storage unavailable (private mode, blocked, etc.): fall back to plain random
}


const pick = messages[index];


document.querySelectorAll(".random-link").forEach(a => { //finds all the elements with "random-link"
    a.textContent = pick.text; // changes the texts
    a.href = pick.url;  //changes the url
});





// functions from here on out
function openSidebar(){
  navbar.classList.add('show')
}

function closeSidebar(){
  navbar.classList.remove('show')
}

