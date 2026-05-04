# Coding Interview Assessment

## Overview

This assessment consists of four tasks designed to evaluate problem-solving, coding ability, and practical frontend/API understanding.

Please complete all tasks and submit your solutions to a structured GitHub repository.

## Submission Instructions

1. Create a GitHub repository.

2. Organise your solution into the following folders:


<table border=1 style='margin: auto; word-wrap: break-word;'><tr><td style='text-align: center; word-wrap: break-word;'>A/</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>B/</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>C/</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>frontend/</td></tr></table>

1. Include a README.md explaining:

a. How to run your code

b. Any assumptions made

2. Submit the repository link.

## Technical Requirements

• Task A & B: Python

• Task C: Written answers (Markdown – submit a md file)

• Frontend Task: HTML/CSS/JavaScript or React/Vue/Next.js

### A. Mystic Waves

In the land of Elaria, a young mage named Nia experiments with a magical energy value x.

She casts a spell that produces a sequence of n waves of energy — alternating between x and -x, starting with x.

For example, if n = 5, the sequence of energies will be: x, -x, x, -x, x

Nia wants to know the total magical energy after all n waves.

## Input

The first line contains an integer  $ t $ ( $ 1 \leq t \leq 100 $) — the number of test cases.

Each of the following t lines contains two integers x and n (1 ≤ x, n ≤ 10).

## Output

For each test case, output a single integer — the total energy after all n waves.

## Example


<table border=1 style='margin: auto; word-wrap: break-word;'><tr><td style='text-align: center; word-wrap: break-word;'>Input</td><td style='text-align: center; word-wrap: break-word;'>Output</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>4</td><td style='text-align: center; word-wrap: break-word;'></td></tr><tr><td style='text-align: center; word-wrap: break-word;'>1 4</td><td style='text-align: center; word-wrap: break-word;'>0</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>2 5</td><td style='text-align: center; word-wrap: break-word;'>2</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>3 6</td><td style='text-align: center; word-wrap: break-word;'>0</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>4 7</td><td style='text-align: center; word-wrap: break-word;'>4</td></tr></table>

### B. CargoCraft Fleet

In the futuristic world of Aerion, the CargoCraft company operates a fleet of transport vehicles designed to carry supplies between colonies.

There are two types of crafts in the fleet:

• Type A crafts have 4 propulsion units.

• Type B crafts have 6 propulsion units.

You receive a report that the fleet's crafts together have n propulsion units in total. However, the report doesn't specify how many crafts of each type there are.

Your task is to determine how many crafts the fleet could possibly have — that is, the minimum and maximum number of crafts that can make up a total of n propulsion units.

If the total n cannot be made using only crafts of Type A and Type B, report that it's impossible.

## Input

The first line contains an integer  $ t (1 \leq t \leq 1000) $ — the number of test cases.

Each of the next t lines contains one integer  $ n $ ( $ 1 \leq n \leq 10^{18} $) — the total number of propulsion units.

## Output

For each test case, print one line containing two integers x and y — the minimum and maximum possible number of crafts in the fleet.

If no valid combination exists, print -1.

## Limitation

Time limit per test: 1 second memory

Limit per test: 256 megabytes

## Example


<table border=1 style='margin: auto; word-wrap: break-word;'><tr><td style='text-align: center; word-wrap: break-word;'>Input</td><td style='text-align: center; word-wrap: break-word;'>Output</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>4</td><td style='text-align: center; word-wrap: break-word;'></td></tr><tr><td style='text-align: center; word-wrap: break-word;'>4</td><td style='text-align: center; word-wrap: break-word;'>1 1</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>7</td><td style='text-align: center; word-wrap: break-word;'>-1</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>24</td><td style='text-align: center; word-wrap: break-word;'>4 6</td></tr><tr><td style='text-align: center; word-wrap: break-word;'>998244353998244352</td><td style='text-align: center; word-wrap: break-word;'>166374058999707392</td></tr><tr><td style='text-align: center; word-wrap: break-word;'></td><td style='text-align: center; word-wrap: break-word;'>249561088499561088</td></tr></table>

## Explanation

• In the first test case, n = 4, meaning there is exactly one Type A craft.

• In the second, n = 7 can't be made from 4s and 6s — hence impossible.

• In the third, n = 24, the fleet could be:

o 4 Type B crafts  $ (6 \times 4 = 24) $,

o 3 Type A + 2 Type B  $ (3 \times 4 + 2 \times 6 = 24) $,

o or 6 Type A crafts  $ (6\times4=24) $.

Thus, the minimum = 4, maximum = 6.

### C. API questions

## Introduction of Xero API

Xero's Accounting API supports accounting transactions such as invoices and credit notes. The invoice endpoint supports retrieving, creating, updating, deleting draft invoices, voiding approved invoices, attaching files, emailing sales invoices, and adding history/notes. The credit note endpoint supports retrieving, creating/updating draft credit notes, adding approved credit notes, allocating credit notes to invoices, deleting draft credit notes, voiding approved credit notes, attachments, history, and notes.

Here is a URL of Xero API below.

https://developer.xero.com/documentation/api/accounting/overview

## Scenario questions

C1. How would you prove that our Xero API connection is working before checking invoices?

C2. If /connections works but GET /Invoices fails, what would you check?

C3. What endpoint would you call to check invoices?

C4. How would you check one specific invoice?

C5. If the invoice API returns 429, how should the backend handle it?

## Frontend Test — PDP

Frontend Coding Test: E-commerce Product Detail Page (PDP) with Add-to-Cart

### 1. Background

Build a Product Detail Page (PDP) for an e-commerce system.

The page should support variant selection, quantity control, and add-to-cart flow.

### 2. Requirements

## 1 ) UI Display

• Display product image, product name, price, and stock status

• Support at least 2 variant dimensions (e.g., color and size/capacity)

• Include a product description section (static content is acceptable)

## 2 ) Interaction Logic

• When variant changes, price and stock update based on the selected SKU

• Quantity control: minimum 1, maximum equals available stock

• After clicking "Add to Cart", show success feedback and update cart count on the page

## 3 ) API/Data

• You may use mock APIs or local JSON data

• Include at least:

- Product detail API

- Add-to-cart API

• Handle the following states:

- Loading

- API error

- Out of stock

### 3. Technical Constraints

• Tech stack is flexible (React / Vue / Next.js are all acceptable)

• Project must be runnable with startup instructions in README

• Keep code structure clean with proper component decomposition

### 4. Deliverables

• Source repository link (GitHub / GitLab)

• README with setup and run instructions

• Screenshots (optional)

### 5. Bonus

• Strong TypeScript typing

• Unit or component tests

• Basic analytics design (e.g., add_to_cart event)

• Performance optimization (e.g., lazy image loading, reducing unnecessary re-renders)