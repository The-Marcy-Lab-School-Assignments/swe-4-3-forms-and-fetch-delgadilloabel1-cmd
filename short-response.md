# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```

**Your Answer:**

The bug is that the first `.then()` does not return the promise from `response.json()`.

Because nothing is returned, the callback implicitly returns `undefined`, so the second `.then()` receives `undefined` as its `data` parameter.

To fix this, we must return the promise:

```js
fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    return response.json(); // return the promise
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => console.error(error.message));
```

Returning `response.json()` ensures the next `.then()` receives the parsed data.

## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module"> tag and `fetch()` call both fail. Explain why, and what they should do instead.

**Your Answer:**

When opening `index.html` directly using the `file://` protocol, the browser blocks certain features for security reasons.

- ES Modules (`<script type="module">`) require an HTTP server.

- `fetch()` requests may fail due to CORS and security restrictions.

- The browser treats local files differently than files served over HTTP.

Instead of using `file://`, the student should run a local development server, like Vite. This serves the app over `http://localhost`, which allows modules and fetch requests to work correctly. USE VEET.

## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```

**Your Answer:**

We check `response.ok` because `fetch()` does **not** reject the promise for HTTP errors like 404 or 500\.

`fetch()` only rejects for network failures: **no internet, failed server**.

If the server responds with:

- 404 (Not Found)

- 500 (Server Error)

- 403 (Forbidden)

`fetch()` **still resolves successfully** but `response.ok` will be `false`.

If we skip checking `response.ok`, we may attempt to parse an error response as JSON and handle it as if it were valid data.

So checking `response.ok` allows us to manually throw an error for HTTP failures that `.catch()` alone would miss.

## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart")
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```

**Your Answer:**

```js
const getJoke = async () => {
  try {
    const response = await fetch(
      "https://v2.jokeapi.dev/joke/Programming?type=twopart",
    );

    if (!response.ok) {
      throw Error(`Fetch failed. ${response.status}`);
    }

    const data = await response.json();

    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
```

## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener("submit", (event) => {
  const name = form.elements.name.value;
  document.querySelector("#output").textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?

**Your Answer:**

The issue is that `event.preventDefault()` is missing.

When the user clicks submit, the browser performs the **default form behavior**, which is to reload the page. Because the page reloads immediately, the updated DOM content **disappears before the user can see it.**

To fix it:

```js
form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop page reload
  const name = form.elements.name.value;
  document.querySelector("#output").textContent = name;
});
```

`event.preventDefault()` **prevents the default** form submission behavior and allows us to handle the form with JavaScript.

## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

- A. Parse the response body with `await response.json()`
- B. Call `event.preventDefault()` to stop the page from reloading
- C. Check `response.ok` and throw an error if the response failed
- D. Update the DOM with the Pokemon's data
- E. Add a `'submit'` event listener to the form
- F. Handle errors in the `catch` block (display an error message)
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- I. Reset the form with `form.reset()`
- J. Create the HTML form with a name input and output elements for displaying results

**Your Answer:**

J, E, B, G, H, C, A, D, F, I
