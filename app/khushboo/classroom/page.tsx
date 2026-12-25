



export default async function Classroom() {
	const response = await fetch("https://jsonplaceholder.typicode.com/users");
	const users = await response.json();

	return (
		<main>
			<h1>Hello from Classroom</h1>
			<ul>
				{users.map((user: User)=>(
					<li key={user.id}>{user.name}</li>
				))}
			</ul>
		</main>
	)
}