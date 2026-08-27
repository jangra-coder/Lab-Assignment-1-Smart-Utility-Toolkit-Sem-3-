# Lab Assignment 1 – Smart Utility Toolkit (Sem-3)

Rahul (2501350043) - WEB-III

Course: Web Dev III (Node.js & Express Backend)
Unit Covered: Unit–1

This assignment is made using only Node.js built-in modules (process, http, fs, crypto).
No npm packages, no Express, no database is used.

### 1. CLI Calculator

```bash
node calculator.js add 10 5
```

Operations available: `add`, `sub`, `mul`, `div`, `mod`, `power`

Output:

```
[3:29:48 PM] LOG: Calculator program started
Operation entered : add
Numbers entered   : 10 5
-----------------------------
Result : 15
-----------------------------
[3:29:48 PM] LOG: Calculator program finished
```

If a wrong operation is given:

```
[3:29:48 PM] ERROR: Invalid operation --> xyz
Available operations : add, sub, mul, div, mod, power
```

### 2. Custom Module (isEven)

```bash
node useModule.js
```

Output:

```
Checking single numbers :
Is 10 even ? --> true
Is 7 even ?  --> false
Is 7 odd ?   --> true

Now checking a list of numbers using loop :
1 is Odd
2 is Even
5 is Odd
8 is Even
```

### 3. HTTP Server

```bash
node server.js
```

Then open these routes in the browser:

| Route | Response |
|-------|----------|
| http://localhost:3000/ | Welcome message |
| http://localhost:3000/about | About page |
| http://localhost:3000/contact | Contact page |
| any other route | 404 error message |

Terminal output:

```
Server is running on http://localhost:3000
Available routes : /  , /about , /contact
[3:30:15 PM] LOG: Request came for route : /about
[3:30:15 PM] ERROR: 404 - Route not found : /random
```

Press `Ctrl + C` to stop the server.

### 4. File Manager (fs module)

```bash
node fileManager.js create notes.txt Hello World
```

```bash
node fileManager.js read notes.txt
```

```bash
node fileManager.js update notes.txt This line was appended.
```

```bash
node fileManager.js delete notes.txt
```

Output of read:

```
[3:30:35 PM] LOG: File read successfully. Content is :
Hello World
This line was appended.
```

If the file does not exist:

```
[3:30:35 PM] ERROR: File not found --> nofile.txt
```

### 5. Dice Generator (crypto module)

```bash
node dice.js 5
```

Output:

```
Rolling the dice 5 times...
-----------------------------
Roll 1 --> Dice Rolled: 4
Roll 2 --> Dice Rolled: 2
Roll 3 --> Dice Rolled: 6
Roll 4 --> Dice Rolled: 4
Roll 5 --> Dice Rolled: 2
-----------------------------
Total of all rolls : 18
[3:30:53 PM] LOG: Dice history saved in diceHistory.txt
```

If no number is given it rolls 3 times by default.

## Bonus parts done

- Timestamp added in the logger module
- Extra calculator operations (`mod` and `power`)
- Dice roll history stored in `diceHistory.txt`

## Note on async behaviour

In `fileManager.js` the last console.log prints **before** the file operation message.
This is because `fs.writeFile()`, `fs.readFile()` etc. are asynchronous, so Node.js does not
wait for them to finish and continues running the next line.
