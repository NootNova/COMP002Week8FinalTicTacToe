Author: Nova Wolta
Purpose: Tic Tac Toe for the week 8 final.

1. Added a var for the 9 cells, a var for the restart button, a var for both score counters, and a var for the different index values to check for Xs and Os that will mean all three line up for a win. Set starting player to an X, and have the game unplayable by default. 

2. 11/26 11:50pm: each event listener works as it should, each cell has an event listener.

3. 11/27 3:30pm: messed with setting event listeners for each of the cells and their class/ids. used 'this' to refer to which cell has been clicked to update that ones text content with the current player, need to work on switching current player.

4. 5:06pm: set up an if/else/if for switching the player and adding text to display the current player, added an if/else for only letting cells be updated if the game is running and the cell is empty. Next up is checking all array values in the win conditions for equality to find a winner and stop the game, followed by adding the score to the local storage!

5. There is so much to add now. 

12/2/2026 8:40pm :

added a click counter that if its total reaches 9 the game is turned off and text displays a tie match.

have a for loop running through the win conditions that get crossed with the array values from field array actual at the location of the condtions asked for, I.e the first win condtion of 0, 1, 2 gets called from the field array actual which is filled with either "", Xs, and Os. Thus then gets crossed out for empty space and if there is full equality the game ends and tallyScore gets called.

tallyscore changes the text area for the player into a ${currentPlayer} wins! and then checks with and if/else/if for which player won, after that the score text area gets updated and then local storage gets set to what the current value is.  [got to live change that repeated player has won to fit one line instead of two]

upon clicking the restart button the click counter goes back to 0, current player is set back to x, the turn text area is updated, [another live update: if I felt like putting the time in, I could see it being worth to add a function that auto updates the turn text area cause of the amount of lines that update it.] Then all cells for the game are cleared and the game is running again.

When the page is loaded, there is an event listener that triggers pageload(), this starts the game and calls for the local storage to update the score. 