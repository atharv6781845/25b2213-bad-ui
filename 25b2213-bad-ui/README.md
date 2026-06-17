# Volume Adjuster UI - (Creatively Bad UI Parody) by Atharv Anil Patil (25b2213)

Intentionally terrible and bad UI assignment made using HTML , CSS and JavaScript

This assignment was built to meet the "Creatively Bad UI" assignment prompt. I made my every attempt to make it hilarious and horrible to work with. It just behaves as everyday computer interactions but breaks them in a way that turns a simple adjustment into absolute chaos and frustration.  

## How it works (Why it's miserable)
* **Volume Buttons:** I am using buttons instead of slider and those button work in a very bad manner to make it look funny
* **Evil Decimal Precision (Makes it even terrible):** To make hitting a target volume mathematically impossible, the app dynamically locks the number of decimal places to a random precision length (e.g., trying to hit 50% and getting 50.1834% instead).
* **Alert Overload (trying to be funny):** The user can't actually see the volume on the main page. They must click a separate "Current Volume" button which halts the entire browser window with an intrusive, passive-aggressive alert modal.
* **The Exploding UI (trying to make it visually unfriendly):** I made every attempt to make it visually bad and unplesing. The layout actively tries to stop you from interacting with it. When hovered over, the buttons awkwardly shrink out of the way. If you manage to actually click down on a button, it scales up to 10x its normal size, violently consuming the viewport right as the browser alert freezes your tab.

## Structure
* `index.html` - Contains HTML file containing all the framework for buttons and text of the web page
* `style.css` - Contains the code for visually unfreindly styling
* `script.js` - Contains the Logic for making it interactive

## Setup Instructions
No external modules or node packages were used by me. Just open 'index.html' in browser and it should work