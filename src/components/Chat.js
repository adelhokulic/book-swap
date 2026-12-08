"use client";

import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import { useAuth } from "@/app/context/authContext";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
	addMessage,
	getRequest,
	listenToMessages,
} from "@/services/swapRequestService";

const Chat = ({ requestId }) => {
	const { user } = useAuth();
	const [request, setRequest] = useState(null);
	const [messages, setMessages] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting },
	} = useForm({ defaultValues: { text: "" } });

	useEffect(() => {
		const loadData = async () => {
			try {
				const requestData = await getRequest(requestId);
				setRequest(requestData);
			} catch (error) {
				setErrorMessage("Could not load this chat. Please try again.");
			} finally {
				setIsLoading(false);
			}
		};
		loadData();
	}, [requestId]);

	useEffect(() => {
		return listenToMessages(requestId, setMessages);
	}, [requestId]);

	const isParticipant =
		request &&
		(user.uid === request.ownerId || user.uid === request.requesterId);
	const isAccepted = request && request.status === "accepted";
	const sortedMessages = [...messages];
	sortedMessages.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
	const isOwner = request && request.ownerId === user.uid;
	const youGive = isOwner ? request?.bookTitle : request?.offeredBookTitle;
	const youGet = isOwner ? request?.offeredBookTitle : request?.bookTitle;
	const otherPerson = isOwner ? request?.requesterEmail : request?.ownerEmail;

	const sendMessage = async (values) => {
		try {
			setErrorMessage("");
			await addMessage(requestId, {
				text: values.text,
				senderId: user.uid,
				senderEmail: user.email,
				createdAt: new Date().toISOString(),
			});
			reset();
		} catch (error) {
			setErrorMessage("Could not send the message. Please try again.");
		}
	};

	if (isLoading) {
		return (
			<Container as="main" className="page-main">
				<div className="loading-state">
					<Spinner animation="border" role="status" />
					<span>Loading chat...</span>
				</div>
			</Container>
		);
	}

	if (!isParticipant) {
		return (
			<Container as="main" className="page-main">
				<div className="empty-state">
					<p className="mb-3">
						This chat doesn&apos;t exist or isn&apos;t yours.
					</p>
					<Button href="/requests" variant="outline-primary">
						Back to My Requests
					</Button>
				</div>
			</Container>
		);
	}

	if (!isAccepted) {
		return (
			<Container as="main" className="page-main">
				<div className="empty-state">
					<p className="mb-3">The chat opens after the swap is accepted.</p>
					<Button href="/requests" variant="outline-primary">
						Back to My Requests
					</Button>
				</div>
			</Container>
		);
	}

	return (
		<Container as="main" className="page-main chat-page">
			<a href="/requests" className="back-link">
				← Back To My Requests
			</a>

			<section className="chat-card">
				<header className="chat-card__head">
					<span className="request-card__label">Chat with</span>
					<h1 className="chat-card__title">{otherPerson}</h1>
					<p className="chat-card__swap">
						You give <strong>{youGive}</strong> ⇄ You get{" "}
						<strong>{youGet}</strong>
					</p>
				</header>

				<div className="chat-messages">
					{sortedMessages.length === 0 && (
						<p className="chat-empty">
							No messages yet. Say hi and agree where to meet.
						</p>
					)}

					{sortedMessages.map((message) => {
						return (
							<div
								key={message.id}
								className={`chat-bubble ${message.senderId === user.uid ? "chat-bubble--mine" : ""}`}
							>
								<p className="chat-bubble__text">{message.text}</p>
								<span className="chat-bubble__time">
									{new Date(message.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit",
									})}
								</span>
							</div>
						);
					})}
				</div>

				{errorMessage && <Alert variant="danger">{errorMessage}</Alert>}
				<Form
					onSubmit={handleSubmit(sendMessage)}
					noValidate
					className="chat-form"
				>
					<Form.Group controlId="text" className="flex-grow-1">
						<Form.Control
							{...register("text", {
								required: "Message text is required",
								maxLength: {
									value: 500,
									message: "Message can't be longer than 500 characters",
								},
								setValueAs: (value) => value.trim(),
							})}
							isInvalid={!!errors.text}
							placeholder="Write a message..."
							autoComplete="off"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.text?.message}
						</Form.Control.Feedback>
					</Form.Group>
					<Button type="submit" disabled={isSubmitting}>
						Send
					</Button>
				</Form>
			</section>
		</Container>
	);
};

export default Chat;
