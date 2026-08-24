type TaskProps = {
	title: string;
	completed: boolean;
};

export default function Task({ title, completed }: TaskProps) {
	return (
		<div>
			<input type="checkbox" checked={completed} readOnly />
			<span>{title}</span>
		</div>
	);
}