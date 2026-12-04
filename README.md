# Investment Calculator

A simple and interactive **Investment Calculator** built using React. This application helps users estimate the future value of their investments based on their initial investment, annual contributions, expected annual return, and investment duration.

## Features

- Enter an initial investment amount.
- Set the annual investment contribution.
- Specify the expected annual return percentage.
- Choose the investment duration in years.
- View the calculated investment results for each year.
- See the yearly interest earned, total interest, investment value, and invested capital.
- Dynamically update results whenever input values change.

## Built With

- **React** – Frontend library for building the user interface.
- **JavaScript (ES6+)** – Application logic and calculations.
- **CSS** – Styling and layout.
- **Vite** – Development server and build tool.

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd investment-calculator
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   ```text
   http://localhost:5173
   ```

## How It Works

The calculator uses the following inputs:

| Input | Description |
|---|---|
| Initial Investment | The starting amount invested. |
| Annual Investment | The additional amount invested every year. |
| Expected Return | The expected annual return percentage. |
| Duration | The total investment period in years. |

The application calculates the interest earned each year and adds the annual contribution to determine the investment's ending value.

## Project Structure

```text
investment-calculator/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── UserInput.jsx
│   │   └── Results.jsx
│   ├── util/
│   │   └── investment.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Learning Outcomes

This project was built as part of my React learning journey and helped me practise:

- React functional components.
- Managing state with the `useState` hook.
- Passing data between components using props.
- Handling user input with event handlers.
- Updating state using the functional state update pattern.
- Rendering dynamic data using JavaScript's `map()` method.
- Separating application logic into reusable utility functions.
- Formatting numbers and currency using `Intl.NumberFormat`.

## Future Improvements

- Add input validation for negative or invalid values.
- Support multiple currencies.
- Add investment growth charts.
- Allow users to compare different investment scenarios.

---

**Note:** This calculator provides estimates based on the expected annual return entered by the user. Actual investment returns may vary.