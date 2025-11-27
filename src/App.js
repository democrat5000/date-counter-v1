import "./styles.css";
import { useState } from "react";

export default function App() {
	return (
		<div className='App'>
			<h1>Hello World !!</h1>
			<Counter />
		</div>
	);

	// function Counter() {
	// 	const [step, setStep] = useState(1);
	// 	const [count, setCount] = useState(0);

	// 	function stepAddDay() {
	// 		setStep((s) => s + 1);
	// 	}

	// 	function stepMinusDay() {
	// 		setStep((s) => s - 1);
	// 	}

	// 	function countAddDay() {
	// 		setCount((c) => c + 1 + (step - 1));
	// 	}

	// 	function countMinusDay() {
	// 		setCount((c) => c - 1 - (step - 1));
	// 	}

	// 	// Capture today's date
	// 	const today = new Date();

	// 	// Calculate future date
	// 	const futureDate = new Date(today);
	// 	futureDate.setDate(today.getDate() + count); // add count days

	// 	// Format the date
	// 	const options = {
	// 		weekday: "short",
	// 		month: "short",
	// 		day: "numeric",
	// 		year: "numeric",
	// 	};
	// 	const futureDateStr = futureDate.toLocaleDateString("en-US", options);

	// 	return (
	// 		<div>
	// 			<div>
	// 				<button onClick={stepMinusDay}>-</button>
	// 				<span>Step: {step}</span>
	// 				<button onClick={stepAddDay}>+</button>
	// 			</div>

	// 			<div>
	// 				<button onClick={countMinusDay}>-</button>
	// 				<span>Count: {count}</span>
	// 				<button onClick={countAddDay}>+</button>
	// 			</div>

	// 			<p>
	// 				{count === 0
	// 					? `Today is ${futureDateStr}`
	// 					: count > 0
	// 					? `${count} days from today will be ${futureDateStr}`
	// 					: `${Math.abs(count)} days ago was ${futureDateStr}`}
	// 			</p>
	// 		</div>
	// 	);
	// }

	function Counter() {
		const [step, setStep] = useState(1);
		const [count, setCount] = useState(0);
		//one assignment in 2 steps
		const date = new Date();
		date.setDate(date.getDate() + count);

		return (
			<div>
				<div>
					{/*no formatting req for btn tag*/}
					{/*Inline onClick functions*/}
					<button onClick={() => setStep((s) => Math.max(0, s - 1))}>-</button>
					<span>Step: {step}</span>
					<button onClick={() => setStep((s) => s + 1)}>+</button>
				</div>
				<br />
				<div>
					<button onClick={() => setCount((c) => c - Math.abs(step))}>-</button>
					<span>Count: {count}</span>
					<button onClick={() => setCount((c) => c + Math.abs(step))}>+</button>
				</div>
				<br />
				<span>
					{count === 0
						? "Today is "
						: count > 0
						? `${count} days from today will be `
						: `${Math.abs(count)} days ago was `}
				</span>
				<span>{date.toDateString()}</span>
			</div>
		);
	}
}
