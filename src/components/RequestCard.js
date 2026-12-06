import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

const STATUS_BADGE = {
	pending: "warning",
	accepted: "success",
	declined: "secondary",
};

const RequestCard = ({ request, type, children }) => {
	const isReceived = type === "received";
	const youGive = isReceived ? request.bookTitle : request.offeredBookTitle;
	const youGet = isReceived ? request.offeredBookTitle : request.bookTitle;
	const otherPerson = isReceived ? request.requesterEmail : request.ownerEmail;

	return (
		<Card className="request-card">
			<Card.Body className="d-flex flex-column gap-3">
				<div className="d-flex justify-content-between align-items-start gap-2">
					<div className="request-card__person">
						<span className="request-card__label">
							{isReceived ? "From" : "To"}
						</span>
						<span className="request-card__email">{otherPerson}</span>
					</div>
					<Badge bg={STATUS_BADGE[request.status]} pill>
						{request.status}
					</Badge>
				</div>

				<div className="request-card__swap">
					<div className="request-card__book">
						<span className="request-card__label">You give</span>
						<strong>{youGive}</strong>
					</div>
					<span className="request-card__arrow" aria-hidden="true">
						⇄
					</span>
					<div className="request-card__book">
						<span className="request-card__label">You get</span>
						<strong>{youGet}</strong>
					</div>
				</div>

				<div className="d-flex justify-content-between align-items-center gap-2 flex-wrap">
					<span className="request-card__date">
						{new Date(request.createdAt).toLocaleDateString()}
					</span>
					{children && <div className="d-flex gap-2">{children}</div>}
				</div>
			</Card.Body>
		</Card>
	);
};

export default RequestCard;
