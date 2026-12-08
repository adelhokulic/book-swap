import Chat from "@/components/Chat";

const ChatPage = async ({ params }) => {
	const { id } = await params;
	return <Chat requestId={id} />;
};

export default ChatPage;
