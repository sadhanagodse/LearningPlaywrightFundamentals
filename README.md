# Playwright Fundamentals

A comprehensive learning project covering Playwright test automation fundamentals to advanced concepts using TypeScript.

## Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/)

## Getting Started

```bash
npm install
npx playwright install
```

## Running Tests

```bash
npx playwright test
```

### Run Specific Test Folders

```bash
npx playwright test tests/01_Basics
```

### Run in Specific Browser

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

### View HTML Report

```bash
npx playwright show-report
```

## Project Structure

| # | Folder | Topic |
|---|--------|-------|
| 01 | `01_Basics` | Playwright basics and introduction |
| 02 | `02_first_tests` | Writing first tests |
| 03 | `03_Locators_Commands` | Locators and commands |
| 04 | `04_Session_Storage` | Session storage handling |
| 05 | `05_Allure_Reporting` | Allure report integration |
| 06 | `06_Multiple_Element_` | Handling multiple elements |
| 07 | `07_WebTables` | Web table interactions |
| 08 | `08_Web_Select_Frames_Iframe` | Select dropdowns, frames & iframes |
| 09 | `09_Frame_Iframe` | Frame and iframe handling |
| 10 | `10_Keyboard_Hover_Drag_Drop` | Keyboard actions, hover, drag & drop |
| 11 | `11_JS_Alerts` | JavaScript alerts handling |
| 12 | `12_Handle_SVG` | SVG element handling |
| 13 | `13_Shadow_DOM` | Shadow DOM interactions |
| 14 | `14_FileUpload` | File upload operations |
| 15 | `15_File_Download` | File download operations |
| 16 | `16_Scroll_toElement` | Scrolling and element navigation |
| 17 | `17_Expect_Assertions` | Expect and assertions |
| 18 | `18_Test_hooks` | Test hooks (beforeEach, afterEach, etc.) |
| 19 | `19_Data_Driven_Testing` | Data-driven testing patterns |
| 20 | `20_Page_Object_Model` | Page Object Model design pattern |
| 21 | `21_Fixture` | Custom fixtures |
| 22 | `22_Misc_Concepts` | Miscellaneous concepts |
| 23 | `23_Advance_Framework` | Advanced framework design |

## Tech Stack

- **Framework:** [Playwright](https://playwright.dev/) v1.61.1
- **Language:** TypeScript
- **Runtime:** Node.js
