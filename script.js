//main elements
const choice1Button = document.getElementById("choice1Button");
const choice2Button = document.getElementById("choice2Button");
const storyText = document.getElementById("storyText");
const sceneImage = document.getElementById("sceneImage");

// inventory elements
const treasureInput = document.getElementById("treasureInput");
const addTreasureButton = document.getElementById("addTreasureButton");
const showInventoryButton = document.getElementById("showInventoryButton");
const inventoryList = document.getElementById("inventoryList");
const headingtreasure = document.getElementById("headingtreasure")
const secretCodeInput = document.getElementById("secretCodeInput");
const secretCodeButton = document.getElementById("secretCodeButton");
const tooltip = document.getElementById("tooltip");


//varaiables
let scene = "1";
let inventory = [];
const winSound = new Audio("win.mp3");   //sound effect for bonus

//event listeners
//1 - shortcut for scenes
choice1Button.addEventListener("click", function(){
    nextScene("a");
});

choice2Button.addEventListener("click", function(){
    nextScene("b");
});

// adding treasure to inventory
addTreasureButton.addEventListener("click", function(){
    const treasure = treasureInput.value;
    if(treasure !== ""){
        inventory.push(treasure);
        treasureInput.value = "";
    }
});

//loop to show inventory when inventory button is clicked
showInventoryButton.addEventListener("click", function(){
    inventoryList.innerHTML = "";
    for(let i = 0; i < inventory.length; i++){
        const li = document.createElement("li");
        li.textContent = inventory[i];
        inventoryList.appendChild(li);
    }
});

//for when mouse hovers over image
sceneImage.addEventListener("mouseover", function(){
    sceneImage.style.opacity = "0.7";
    tooltip.style.display = "block";
});

//taking mouse off image
sceneImage.addEventListener("mouseout", function(){
    sceneImage.style.opacity = "1";
    tooltip.style.display = "none";
});

//if . key is pressed, it says alert
document.addEventListener("keydown", function(event){
    if(event.key === "."){
        alert("You carefully observe your surroundings...");
    }
});

//for when button for secret ending is clicked
secretCodeButton.addEventListener("click", function(){
    secretEnding();
});

// changes background when input is clicked for treasure
treasureInput.addEventListener("focus", function(){
    treasureInput.style.backgroundColor = "#fff3cd";
});

//when user clicks out of input box, it turns white again
treasureInput.addEventListener("blur", function(){
    treasureInput.style.backgroundColor = "white";
});

//highlight button when hovering
choice1Button.addEventListener("mouseover", function(){
    choice1Button.style.backgroundColor = "#c48a5a";
});
choice1Button.addEventListener("mouseout", function(){
    choice1Button.style.backgroundColor = "#8b5e3c";
});
choice2Button.addEventListener("mouseover", function(){
    choice2Button.style.backgroundColor = "#c48a5a";
});
choice2Button.addEventListener("mouseout", function(){
    choice2Button.style.backgroundColor = "#8b5e3c";
});

//functions for story
function nextScene(letter){
    try{
        scene += letter;
        updateStory();
    } catch(error){
        console.log("Scene error:", error);
    }
}
function endStory(text){
    try{
        storyText.textContent = text;
        choice1Button.style.display = "none";
        choice2Button.style.display = "none";
        // reset styles first
        document.body.style.backgroundColor = "#d9c89e";
        storyText.style.color = "black";
    // lose condition (caught by Red Vultures)
    if(
        text.includes("capture") ||
        text.includes("chases you") ||
        text.includes("chase you") ||
        text.includes("escape with your life") ||
        text.includes("treasure remains hidden") ||
        text.includes("treasure remains lost")
    ){
        document.body.style.backgroundColor = "#5a0000";
    }
    } catch(error){
        console.log("Ending error:", error);
    }
}

//images function
function changeImage(imageName){
    sceneImage.src = imageName;
}

//treasure reward function
function showTreasureReward(){
    headingtreasure.style.display = "inline"
    treasureInput.style.display = "inline";
    addTreasureButton.style.display = "inline";
    showInventoryButton.style.display = "inline";
    inventoryList.style.display = "block";
    winSound.play();  //playing win sound for bonus
}

// secret ending function
function secretEnding(){
    if(secretCodeInput.value === "1867"){
        sceneImage.src = "treasure.jpg";
        endStory("SECRET ENDING: You discovered a hidden shortcut to the abandoned mine. Inside you find an even larger stash of gold that no treasure hunter has ever seen. You secretly leave Red Canyon richer than anyone in Dry Creek.");
        showTreasureReward();
    } else{
        alert("Wrong code.");
    }
}

//story logic
function updateStory(){
    //start
    if(scene === "1a"){
        storyText.textContent = "The saloon is filled with cowboys, gamblers, and traveling miners.";
        choice1Button.textContent = "Talk to the Bartender.";
        choice2Button.textContent = "Sit down at the Poker Table of Cowboys";
        changeImage("saloon.jpg");
    }
    else if(scene === "1b"){
        storyText.textContent = "The sheriff tells you the Red Vultures gang has been stealing gold shipments and hiding somewhere in Red Canyon. He says the main canyon trail is the fastest way to reach the area, but an old supply trail winds through the hills and eventually connects to the canyon from above. The main trail will get you there quickly, but the sheriff warns that the Red Vultures often travel that same route.";
        choice1Button.textContent = "Take the main trail";
        choice2Button.textContent = "Take the old supply trail";
        changeImage("sheriff.jpg");
    }
    //saloon
    else if(scene === "1aa"){
        storyText.textContent = "The bartender warns you about the Red Vultures gang. They guard the canyon and scare off anyone looking for gold. He mentions a secret trail behind an abandoned mine that few people know about.";
        choice1Button.textContent = "Use the secret trail to reach the canyon.";
        choice2Button.textContent = "Ignore the warning and take the main road.";
        changeImage("saloon.jpg");
    }
    else if(scene === "1ab"){
        storyText.textContent = "You join a group of cowboys playing poker.";
        choice1Button.textContent = "Bluff aggressively.";
        choice2Button.textContent = "Play carefully.";
        changeImage("saloon.jpg");
    }
    //sherrif
    else if(scene === "1ba"){
        storyText.textContent = "Before you ride out, the sheriff stops you again. The main trail is clean and easy to navigate. You must decide what time of day you want to travel.";
        choice1Button.textContent = "Ride into Red Canyon during daylight.";
        choice2Button.textContent = "Wait until nightfall and sneak into the canyon.";
        changeImage("sheriff.jpg");
    }
    else if(scene === "1bb"){
        storyText.textContent = "Before you leave, the sheriff warns you about the old supply trail. The trail is narrow and filled with loose rocks. It takes longer, but most travelers avoid it. You must decide what time of day you want to travel.";
        choice1Button.textContent = "Take the supply trail during daylight.";
        choice2Button.textContent = "Travel the supply trail at night.";
        changeImage("sheriff.jpg");
    }
    //second level
    else if(scene === "1aaa"){
        storyText.textContent = "You follow the secret trail behind the abandoned mine. The narrow path winds through rocks and hidden cliffs until it finally opens into Red Canyon. You spot an old mine entrance partially covered by wooden boards, but you also hear voices from the Red Vultures gang nearby.";
        choice1Button.textContent = "Enter the mine quickly before the gang notices you and search for the gold.";
        choice2Button.textContent = "Hide and wait for the gang to leave before exploring the mine.";
        changeImage("supplytrail.jpg");
    }
    else if(scene === "1aab"){
        changeImage("redvultures.jpg");
        endStory("Ignoring the bartender’s warning, you take the main road toward Red Canyon. The path is wide and easy to travel. While traveling, you turn around and realize the Red Vultures have found you. You have now become like the many treasurers before you.");
    }
    else if(scene === "1aba"){
        storyText.textContent = "You bluff aggressively at the poker table and win a large pile of chips. The cowboys stare at you with a mix of respect and suspicion. One cowboy leans closer and quietly tells you he once saw an old mine entrance hidden in Red Canyon. You aren’t sure if he’s telling the truth or trying to trick you.";
        choice1Button.textContent = "Trust the cowboy’s directions and ride to the location he described.";
        choice2Button.textContent = "In case the cowboy is lying, search the canyon yourself.";
        changeImage("saloon.jpg");
    }
    else if(scene === "1abb"){
        storyText.textContent = "You play carefully and slowly win the cowboys’ trust. After a few rounds, they begin talking more openly about the Red Vultures. One of them says the gang usually guards the canyon entrance, but sometimes they leave to move stolen gold.";
        choice1Button.textContent = "Ride to the canyon immediately while the gang might be gone.";
        choice2Button.textContent = "Wait nearby and secretly follow the gang when they leave town.";
        changeImage("saloon.jpg");
    }
    else if(scene === "1baa"){
        storyText.textContent = "You ride toward Red Canyon under the bright desert sun. The open trail lets you see far ahead, but it also makes it easy for others to see you. As you approach the canyon entrance, you spot two Red Vultures guards standing near the rocks.";
        choice1Button.textContent = "Surprise attack the guards";
        choice2Button.textContent = "Try to sneak past the guards";
        changeImage("maintrail.jpg");
    }
    else if(scene === "1bab"){
        storyText.textContent = "You wait until the sun disappears behind the hills. Under the moonlight you quietly ride toward Red Canyon. The darkness hides your approach, but the canyon becomes harder to navigate.";
        choice1Button.textContent = "Wait till sunrise so you can see the path";
        choice2Button.textContent = "Continue navigating the trail in the dark";
        changeImage("maintrail.jpg");
    }
    else if(scene === "1bba"){
        storyText.textContent = "The old supply trail winds through steep hills and narrow paths. Traveling in daylight helps you avoid falling rocks and dangerous cliffs. After hours of riding, you finally reach the top of Red Canyon and spot the gang below guarding the entrance.";
        choice1Button.textContent = "Look around for another way to enter the cave.";
        choice2Button.textContent = "Descend down the canyon.";
        changeImage("supplytrail.jpg");
    }
    else if(scene === "1bbb"){
        storyText.textContent = "You ride the dangerous supply trail under the cover of darkness. The path is quiet and hidden, but every step is risky. Near the canyon edge you see faint lanterns from the gang below.";
        choice1Button.textContent = "Try to quietly sneak down into the canyon.";
        choice2Button.textContent = "Wait and watch the guards to see if they leave.";
        changeImage("supplytrail.jpg");
    }
    //endings
    else if(scene === "1aaaa"){
        changeImage("treasure.jpg");
        endStory("You rush into the mine before the Red Vultures notice you. Inside the dark tunnel, you find old mining tools and broken carts. After searching deeper, you discover a wooden chest filled with gold bars. You ride back to Dry Creek with the treasure of Red Canyon.");
        showTreasureReward();
    }
    else if(scene === "1aaab"){
        changeImage("treasure.jpg");
        endStory("You hide behind the rocks and wait for the Red Vultures to leave. After a long time, the gang finally rides away from the canyon. You quietly gather the treasure before anyone notices and escape.");
        showTreasureReward();
    }
    else if(scene === "1abaa"){
        changeImage("treasure.jpg");
        endStory("You trust the cowboy’s directions and ride to the location he described. After hours of searching, you finally find a hidden mine entrance tucked between large rocks. You collect the gold and leave Red Canyon richer than any treasure hunter before you.");
        showTreasureReward();
    }
    else if(scene === "1abab"){
        changeImage("redvultures.jpg");
        endStory("Not fully trusting the cowboy, you decide to search the canyon yourself. You spend hours riding through the canyon but never find the mine. Suddenly, the Red Vultures appear and begin chasing you through the canyon. You barely escape with your life, but the treasure remains hidden.");
    }
    else if(scene === "1abba"){
        changeImage("treasure.jpg");
        endStory("You ride to the canyon immediately, hoping the gang has already left. When you arrive, the canyon entrance is quiet and empty. You take the gold and leave before the Red Vultures return.");
        showTreasureReward();
    }
    else if(scene === "1abbb"){
        changeImage("redvultures.jpg");
        endStory("You decide to wait and secretly follow the gang when they leave town. Late that night, the Red Vultures ride out toward Red Canyon carrying several bags. You follow them from a distance, but they eventually notice you. The gang chases you away, and the treasure of Red Canyon remains lost.");
    }
    else if(scene === "1baaa"){
        changeImage("treasure.jpg");
        endStory("You charge forward before they can react. Your sudden attack surprises the guards and they scatter. Inside the canyon you discover the hidden mine and strike gold before the gang can regroup. You escape Dry Creek rich and famous.");
        showTreasureReward();
    }
    else if(scene === "1baab"){
        changeImage("redvultures.jpg");
        endStory("You try to sneak past the guards, but one of them notices you. Within seconds, the entire gang surrounds you. The Red Vultures capture you, and the treasure is lost once again.");
    }
    else if(scene === "1baba"){
        changeImage("treasure.jpg");
        endStory("You carefully move through the shadows and avoid the gang's patrols. Deep inside the canyon you discover the abandoned mine filled with hidden gold. You claim the treasure before anyone notices.");
        showTreasureReward();
    }
    else if(scene === "1babb"){
        changeImage("redvultures.jpg");
        endStory("The dark trail causes your horse to stumble on loose rocks. The noise alerts the Red Vultures nearby. They chase you out of the canyon and you barely escape with your life.");
    }
    else if(scene === "1bbaa"){
        changeImage("treasure.jpg");
        endStory("From above, you notice a hidden shaft leading into the mine. You climb down quietly and find the gold without ever being seen. You outsmart the Red Vultures and leave with the treasure.");
        showTreasureReward();
    }
    else if(scene === "1bbab"){
        changeImage("redvultures.jpg");
        endStory("As you descend the canyon wall, loose rocks fall and alert the gang. The Red Vultures chase you away before you can reach the mine.");
    }
    else if(scene === "1bbba"){
        changeImage("treasure.jpg");
        endStory("You slowly climb down the rocky wall while the guards are distracted. The darkness hides you, and you manage to slip into the mine without being seen. You escape with the treasure before sunrise.");
        showTreasureReward();
    }
    else if(scene === "1bbbb"){
        changeImage("redvultures.jpg");
        endStory("You wait too long watching the guards. Suddenly one of them spots you on the ridge. They shout and begin climbing toward you. You barely escape the trail and ride away before they catch you.");
    }
}