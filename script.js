// Arrays
// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// console.log(nums[2]); // output: 3

// Array Exercise
// let movies = ['Nightmare Before Christmas', 'Edward Scissorhands', 
    // 'Beetlejuice', 'Halloween Tree'];

// Access Arrays with [] square bracket notation
    // console.log(movies[3]);

// All arrays have access to the .length property
    // console.log(movies.length); // output: 4

// Arrays are meant to be looped over
// for (let mov of movies) {
    // console.log(mov);
// }

// Adding Elements to the end of the Array, using .length
// movies[movies.lenth] = 'Corpse Bride';
// console.log(movies);

//Overriding elements in an array using [ ] notation
// movies[movies.length - 1] = 'Frankenweeie';
// console.log(moviess);

// console.log(movies.length);

// movies[10] = 'Cars';
// console.log(movies[8]);

// movies.length = 50;
// console.log(movies);

// Truncate or erase all but the first 3 indexes
// movies.length = 3;
// console.log(movies);

let classMovies = ["The Rings", "Interstellar", "Scream", "The Matrix"];

let ourMovie = movies.concat(classMovies);

// console.log(ourMovie);

// ourMovie = ourMovie.join();

// console.log(typeof ourMovie);

// Push (adds) / Pop (removes from the end)
ourMovie.push("Airplane", "Airplane 2", "Soul Plane", "13", 23, true);
console.log(ourMovie);

// ourMovie.pop();
// console.log(ourMovie)

// .unshift() (add to the beginning of array)
ourMovie.unshift('Lion King');

console.log(ourMovie);
// .shift()  (remove from the beginning of the array)
ourMovie.shift();

console.log(ourMovie);

// Splice
ourMovie.splice(12, 3, "Lilo & Stitch");
console.log(ourMovie);

let firstFive = ourMovie.slice(0, 6);

console.log(firstFive);
