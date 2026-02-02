import { useEffect, useState } from "react";

import "./App.css";

function App() {
	const [datos, setDatos] = useState({ respuesta: " hola" });

	async function leerDatos() {
		try {
			const peticion = await fetch("http://localhost:3000/posts");
			if (!peticion.ok) throw new Error("Error en la petición");
			const resp = await peticion.json();
			setDatos(resp);
		} catch (error) {
			console.error("Error:", error);
			setDatos({ error: error.message });
		}
	}

	useEffect(() => {
		leerDatos();
	}, []);

	return (
		<>
			<div>Hola</div>
			<div>{JSON.stringify(datos)}</div>
		</>
	);
}

export default App;
