import { useState, useEffect } from 'react';

import styles from './App.module.css';

export const App = () => {
	const [toDo, setToDo] = useState([]);

	useEffect(() => {
		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((response) => {
				if (!response.ok) {
					throw new Error('Ошибка');
				}
				return response.json();
			})
			.then((loadedData) => setToDo(loadedData))
			.catch((error) => console.log(error));
	}, []);

	return (
		<div className={styles.App}>
			<div className={styles.header}>
				<div className={styles.motivationHeader}>Just DO IT!</div>
				<div className={styles.heading}>TODO List</div>
				<div className={styles.motivationHeader}>Start NOW!</div>
			</div>
			{toDo.map(({ id, title }) => (
				<div className={styles.toDoItem} key={id}>
					<input type="checkbox"></input>
					<p>{title}</p>
				</div>
			))}
		</div>
	);
};
