# Java Metro

An interactive Core Java course: 43 animated lessons on a metro map, six labs
(streams, virtual threads, record patterns, HashMap, thread race and garbage
collector) and a release time machine (Java 8 to 27). The labs are simulations;
they do not execute Java in the browser.

## Run it
Open `index.html` in a browser. There is nothing to install.
Fonts load from Google Fonts; offline, the page uses system fonts.

## Layout
| Path | What it holds |
|---|---|
| `index.html` | Page shell |
| `css/style.css` | Styles and light/dark colours |
| `js/app.js` | Map, lesson player, labs, time machine |
| `content/*.txt` | Lesson source. Edit these |
| `data/*.js` | Generated from `content/` and `tools/releases.py` |
| `examples/` | Each lesson's `Main.java` |
| `tools/` | Build scripts |

## Change a lesson
Needs Python 3 and JDK 21 or newer. Run from the project folder:

    python3 tools/build.py       # compiles and runs every example, writes data/lessons.js and examples/
    python3 tools/releases.py    # writes data/releases.js

`examples/` is overwritten by the build, so edit the code in `content/`.

A lesson in `content/` looks like this:

    =lesson id | Title | One-line summary
    nodeId Label | small text @column,row
    # Step title
    Step explanation. `code` and **bold** work.
    on: nodeId otherId
    link: nodeId>otherId label
    set: nodeId=new small text
    note: nodeId=callout
    ```java
    public class Main { ... }
    ```
    ? Quiz question
    * correct answer
    - wrong answer
    - wrong answer
    = why

## Run one example
    cd examples/01/run
    javac Main.java
    java Main

## Put it online
It is a static site. Upload the folder to GitHub Pages, Vercel or Netlify as it is.

## Not verified
The Java 25, 26 and 27 code in the time machine has not been compiled.
The page labels which snippets were compiled.
