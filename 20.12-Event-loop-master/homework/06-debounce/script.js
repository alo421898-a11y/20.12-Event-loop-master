// Task 6: debounce (Hard)
// Write a debounce function with a timer.
//
// - Debounce is used in a search box: the search starts only when the user stops typing.
// - Write debounce(fn, ms). It returns a new function. Every call clears the old timer (clearTimeout) and starts a new one with setTimeout. When the timer ends, it calls fn with the last arguments.
// - The page calls search("a"), search("ab"), search("abc") at once, and search("abcd") 300 ms later. Expected: only two searches run.
//
// Expected result:
// Search: abc
// Search: abcd

// your code
function debounce(fn, ms) {
  let timerId;

  return function (...args) {
    clearTimeout(timerId);

    timerId = setTimeout(() => {
      fn.apply(this, args);
    }, ms);
  };
}

function search(query) {
  console.log("Search: " + query);
}

const debouncedSearch = debounce(search, 200);

debouncedSearch("a");
debouncedSearch("ab");
debouncedSearch("abc");

setTimeout(() => {
  debouncedSearch("abcd");
}, 300);