import { useState } from "react";

export default function BackgroundChanger() {
    const [color, setColor] = useState("white");
  
	function changeColor(color) {
        setColor(color);
    }

	return (
		<div style={{backgroundColor:color}} className="min-h-screen">
			<div className="inset-x-0 outline-1 mx-17 py-3 fixed flex flex-wrap justify-center bottom-20 rounded-2xl bg-white shadow-2xl" >
				<button
					className="bg-red-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("red")}
				>
					Red
				</button>
				<button
					className="bg-yellow-500 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("yellow")}
				>
					Yellow
				</button>
				<button
					className="bg-green-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("green")}
				>
					Green
				</button>
				<button
					className="bg-black mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("black")}
				>
					Black
				</button>
				<button
					className="bg-blue-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("blue")}
				>
					Blue
				</button>
				<button
					className="bg-gray-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("gray")}
				>
					Gray
				</button>
				<button
					className="bg-purple-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("purple")}
				>
					Purple
				</button>
				<button
					className="bg-orange-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("orange")}
				>
					Orange
				</button>
				<button
					className="bg-sky-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("skyblue")}
				>
					Sky
				</button>
				<button
					className="bg-pink-600 mx-2 rounded-2xl px-4 py-2 text-white w-24"
					onClick={() => changeColor("pink")}
				>
					Pink
				</button>
			</div>
		</div>
	);
}