/*

The completed project should, when executed, do the following:

Deal 26 Cards to each Player from a Deck of 52 cards.
Iterate through the turns where each Player plays a Card.
The Player who played the higher card is awarded a point.
-Ties result in zero points for both Players.
After all cards have been played, display the score and declare the winner.
create 52 cards with 4 groups of munbers 1-13



shuffle cards, raddomive order
split deck in two
peel off cards from each deck, compare and have winner take both cards.
Reach end of deck, compare who has the most cards

can card creation and shuffling be done at same time?

*/

// create a deck of 52 cards with 4 groups of suits
// array for storing the cardsls

// array for cards rank, 1,2,3,
// array for cards suites

class Deck {
	constructor() {
	this.deck = [];
	this.ranks = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
	this.suits = ["diamonds", "hearts", "spades", "clubs"];
  }


createDeck() {
	
	for (let i = 0; i < this.suits.length; i++) {
		for(let x = 0; x < this.ranks.length; x++) {
			let card = {
			name: `${this.ranks[x]} of ${this.suits[i]}` ,
			value: x + 1	
		}
			this.deck.push(card)
			//console.log(card)
		}
	}

}



shuffleDeck() {

	for (let i = this.deck.length - 1; i > 0;  i--) {
		let j = Math.floor(Math.random() * (i + 1));
		[this.deck[i], this.deck[j]] = [this.deck[j], this.deck[j]];
	}
}
	// for 900 turns
	// switch the values of two random cards
	// for (var i = 0; i < 900; i++) {
	// 	var location1 = Math.floor((Math.random() * deck.length));
	// 	var location2 = Math.floor((Math.random() * deck.length));
	// 	var tmp = deck[location1];

	// 	deck[location1] = deck[location2];
	// 	deck[location2] = tmp;
	// }
}




/*function renderDeck()

{
	document.getElementById('deck').innerHTML = '';
	for(var i = 0; i < deck.length; i++)
	{
		var card = document.createElement("div");
		var value = document.createElement("div");
		var suit = document.createElement("div");
		card.className = "card";
		value.className = "value";
		suit.className = "suit " + deck[i].Suit;

		value.innerHTML = deck[i].Value;
		card.appendChild(value);
		card.appendChild(suit);

		document.getElementById("deck").appendChild(card);
	}
}

*/


class Game {
	constructor() {
		this.player1 = {
			name: `player 1` ,
			score: 0,
			hand: []
		}
		this.player2 = {
			name: `player 2` ,
			score: 0,
			hand: []
		}
	
	}



playGame() {

const deck = new Deck
deck.createDeck()
deck.shuffleDeck()

while (deck.deck.length !== 0) {
		this.player1.hand.push(deck.deck.shift())
		this.player2.hand.push(deck.deck.shift())
	}

	//play the game 26 times
for (let i = 0; i < this.player1.hand.length; i++){
	if (this.player1.hand[i].value > this.player2.hand[i].value) {
		this.player1.score ++
		console.log(`
			P1 card is: ${this.player1.hand[i].name}
			P2 card is: ${this.player2.hand[i].name}
			Player 1 wins this round with a ${this.player1.hand[i].name}
			Current score: P1 ${this.player1.score}, P2 ${this.player2.score}
			`)
	} else if (this.player2.hand[i].value > this.player1.hand[i].value) {
		this.player2.score ++
		console.log(`
			P1 card is: ${this.player1.hand[i].name}
			P2 card is: ${this.player2.hand[i].name}
			Player 2 wins this round with a ${this.player2.hand[i].name}
			Current score: P1 ${this.player1.score}, P2 ${this.player2.score}
			`)
	} else {
			console.log(`
			P1 card is: ${this.player1.hand[i].name}
			P2 card is: ${this.player2.hand[i].name}
			This round is a draw 
			Current score: P1 ${this.player1.score}, P2 ${this.player2.hand[i].score}
			`)
		}

	}

	if (this.player1.score > this.player2.score) {
		console.log(`Player one is the winner this time with ${this.player1.score} points`)
	} else if (this.player2.score > this.player1.score) {
		console.log(`Player two is the winner this time with ${this.player2.score} points`)
	} else {
console.log(`This is a draw`)
	}
  }
}






const game = new Game
game.playGame()

/*

function load()
{
	deck = getDeck();
	shuffle();
	renderDeck();
}




		
		}
	)
}
window.onload = load;

/*

//Pull cards from top for player 1 and from the bottom for player 2
//pull bottom card from deck and add it to bottomCard array
for (let tricks = 0; tricks < 27; tricks++){

let bottomCard = shuffle.pop();
//pull top card from deck and add it to topCard array
let topCard = shuffle.shift();
}
//compare cards pulled

if (topCard < bottomCard) {
	topPlayer = topPlayer++
	console.log(`top player wins this round with a ${topCard()}`);
} else if {
	(topCard > bottomCard) {
    bottomPlayer = bottomPlayer++
    console.log(`bottom player wins this round with a ${bottomCard()}`);
	}
} else {
	// this is a draw, players score 0
	console.log(`this is a draw, no winner this time`);
}



//at end of 26 rounds, declare a winner





/*let suits = ["spades", "diamonds", "clubs", "hearts"];
let values = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];


function getDeck()
{
	let deck = new Array();

	for(let i = 0; i < suits.length; i++)
	{
		for(let x = 0; x < values.length; x++)
		{
			let card = {Value: values[x], Suit: suits[i]};
			deck.push(card);
		}
	}
	return deck;

}
//console.log(card);
//console.log(deck);
//onsole.log(getDeck[i]);

// shuffle cards

function shuffle(deck)
{
	// for 1000 turns
	// switch the values of two random cards
	for (let i = 0; i < 1000; i++)
	{
		let location1 = Math.floor((Math.random() * deck.length));
		let location2 = Math.floor((Math.random() * deck.length));
		let tmp = deck[location1];

		deck[location1] = deck[location2];
		deck[location2] = tmp;
	}
}
// split deck or take one from bottom and one from top, The pop() method ?
// compare first pairing
// higher takes both cards into an array
// At end of 26 rounds compare both arrays to determin winner.
*/

