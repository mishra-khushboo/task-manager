export default function RohanProfilePage() {
	const users = [
		{
			id: 1,
			name: 'Rohan',
			email: 'rohan.gupta@gmail.com',
			bio: 'Software engineer with a passion for web development and open-source contributions.'
		},
		{
			id: 2,
			name: 'Neha',
			email: 'neha.sharma@gmail.com',
			bio:"UX designer with a focus on creating intutive and engaging user experiences."
		}
	]
	return (
		<div>
			<h1>Rohan's profile Page</h1>
			<p>Welcome to Rohan's Profile! Here you can find info!</p>
		</div>
	)
}