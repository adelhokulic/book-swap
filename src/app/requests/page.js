"use client";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import RequestCard from "@/components/RequestCard";
import { useAuth } from "../context/authContext";
import { useEffect, useState } from "react";
import {
	acceptRequest,
	declineRequest,
	getRequests,
} from "@/services/swapRequestService";

const MyRequests = () => {
	const { user } = useAuth();
	const [requests, setRequests] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		const loadData = async () => {
			try {
				const allRequests = await getRequests();
				const myRequests = allRequests.filter(
					(request) =>
						request.ownerId === user.uid || request.requesterId === user.uid,
				);
				const sortedRequests = [...myRequests];
				sortedRequests.sort(
					(a, b) => new Date(b.createdAt) - new Date(a.createdAt),
				);
				setRequests(sortedRequests);
			} catch (error) {
				setErrorMessage("Could not load your requests. Please try again.");
			}

			setIsLoading(false);
		};
		loadData();
	}, [user]);

	const receivedRequests = requests.filter(
		(request) => request.ownerId === user.uid,
	);
	const sentRequests = requests.filter(
		(request) => request.requesterId === user.uid,
	);

	const handleDecline = async (request) => {
		try {
			await declineRequest(request.id);
			window.location.reload();
		} catch (error) {
			window.alert("Could not decline the request. Please try again.");
		}
	};
	const handleAccept = async (request) => {
		try {
			await acceptRequest(request);
			window.location.reload();
		} catch (error) {
			window.alert("Could not accept the request. Please try again.");
		}
	};

	return (
		<Container as="main" className="page-main">
			<div className="section-head mt-0">
				<div>
					<h1 className="page-title mb-1">My Requests</h1>
					<p className="section-subtitle">
						Swap requests you received and the ones you sent.
					</p>
				</div>
			</div>

			{isLoading && (
				<div className="loading-state">
					<Spinner animation="border" role="status" />
					<span>Loading your requests...</span>
				</div>
			)}
			{errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

			{!isLoading && !errorMessage && (
				<>
					<section className="requests-section">
						<div className="section-head">
							<h2 className="section-title">Received</h2>
							<span className="results-count">{receivedRequests.length}</span>
						</div>

						{receivedRequests.length === 0 && (
							<p className="empty-state">
								No one has asked for your books yet.
							</p>
						)}

						<Row xs={1} md={2} className="g-4">
							{receivedRequests.map((request) => {
								return (
									<Col key={request.id}>
										<RequestCard type="received" request={request}>
											{request.status === "pending" && (
												<>
													<Button
														size="sm"
														variant="outline-secondary"
														onClick={() => handleDecline(request)}
													>
														Decline
													</Button>
													<Button
														size="sm"
														onClick={() => handleAccept(request)}
													>
														Accept
													</Button>
												</>
											)}
											{request.status === "accepted" && (
												<Button size="sm" href={`/requests/${request.id}`}>
													Messages
												</Button>
											)}
										</RequestCard>
									</Col>
								);
							})}
						</Row>
					</section>
					<section className="requests-section">
						<div className="section-head">
							<h2 className="section-title">Sent</h2>
							<span className="results-count">{sentRequests.length}</span>
						</div>

						{sentRequests.length === 0 && (
							<div className="empty-state">
								<p className="mb-3">You haven&apos;t sent any requests yet.</p>
								<Button href="/" variant="outline-primary">
									Browse books
								</Button>
							</div>
						)}

						<Row xs={1} md={2} className="g-4">
							{sentRequests.map((request) => {
								return (
									<Col key={request.id}>
										<RequestCard type="sent" request={request}>
											{request.status === "accepted" && (
												<Button size="sm" href={`/requests/${request.id}`}>
													Messages
												</Button>
											)}
										</RequestCard>
									</Col>
								);
							})}
						</Row>
					</section>
				</>
			)}
		</Container>
	);
};

export default MyRequests;
