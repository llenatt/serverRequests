import { useState, useEffect } from 'react';

export const useRequestGetToDos = () => {
	const [toDo, setToDo] = useState([]);

	const requestGetTodos = () => {
		fetch('https://jsonplaceholder.typicode.com/posts')
			.then((response) => response.json())
			.then((loadedData) => setToDo(loadedData));
	};

	return { requestGetTodos, toDo };
};
