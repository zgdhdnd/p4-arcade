import type { SocketTicket } from '#lib/liars-dice/connection.svelte.js';

const PING_MS = 10_000;
const PONG_MS = 5_000;
const MAX_RETRY_MS = 8_000;
const HIDDEN_LIMIT_MS = 5 * 60_000;

export interface ChatMessage {
	id: string;
	userId: string;
	username: string;
	text: string;
	sentAt: string;
}

type ServerMessage =
	| { type: 'history'; payload: { messages: ChatMessage[]; more: boolean } }
	| { type: 'older'; payload: { messages: ChatMessage[]; more: boolean } }
	| { type: 'message'; payload: ChatMessage }
	| { type: 'error'; payload: { message: string } }
	| { type: 'pong'; payload: Record<string, never> };

type ClientMessage =
	| { type: 'authenticate'; payload: { ticket: string } }
	| { type: 'message'; payload: { text: string } }
	| { type: 'older'; payload: { before: string } }
	| { type: 'ping'; payload: Record<string, never> };

export class ChatRoom {
	messages = $state.raw<ChatMessage[]>([]);
	more = $state(false);
	loaded = $state(false);
	online = $state(false);
	draft = $state('');
	sending = $state(false);
	loadingOlder = $state(false);
	problem = $state<string | null>(null);
	ended = $state<string | null>(null);

	readonly #userId: string;
	#socket: WebSocket | null = null;
	#active = false;
	#attempts = 0;
	#lastHeard = 0;
	#retryTimer: ReturnType<typeof setTimeout> | undefined;
	#pingTimer: ReturnType<typeof setInterval> | undefined;

	constructor(userId: string) {
		this.#userId = userId;
	}

	open() {
		if (this.#active || this.ended) return;
		this.#active = true;
		this.#attempts = 0;
		this.#pingTimer = setInterval(() => this.#ping(), PING_MS);
		void this.#connect();
	}

	stop() {
		this.#active = false;
		clearTimeout(this.#retryTimer);
		clearInterval(this.#pingTimer);
		this.#hangUp();
	}

	stopWhenHidden() {
		let timer: ReturnType<typeof setTimeout> | undefined;
		const check = () => {
			clearTimeout(timer);
			if (document.hidden) timer = setTimeout(() => this.stop(), HIDDEN_LIMIT_MS);
			else this.open();
		};
		document.addEventListener('visibilitychange', check);
		return () => {
			clearTimeout(timer);
			document.removeEventListener('visibilitychange', check);
		};
	}

	say() {
		const text = this.draft.trim();
		if (!text || !this.online || this.sending) return;
		this.problem = null;
		this.sending = true;
		this.#send({ type: 'message', payload: { text } });
	}

	loadOlder() {
		if (!this.online || this.loadingOlder || this.messages.length === 0) return;
		this.loadingOlder = true;
		this.#send({ type: 'older', payload: { before: this.messages[0].id } });
	}

	async #connect() {
		try {
			const response = await fetch('/ticket', { method: 'POST' });
			if (!this.#active) return;
			if (response.status === 401) {
				this.ended = 'Your login has expired. Log in again to chat.';
				return this.stop();
			}
			if (!response.ok) return this.#retry();

			const { ticket, url }: SocketTicket = await response.json();
			if (!this.#active) return;

			const socket = new WebSocket(`${url}/chat`);
			this.#socket = socket;
			socket.onopen = () => this.#send({ type: 'authenticate', payload: { ticket } });
			socket.onmessage = (event) => this.#receive(JSON.parse(event.data) as ServerMessage);
			socket.onclose = () => this.#retry();
		} catch {
			this.#retry();
		}
	}

	#receive(message: ServerMessage) {
		this.#lastHeard = Date.now();

		switch (message.type) {
			case 'history':
				this.messages = message.payload.messages;
				this.more = message.payload.more;
				this.loaded = true;
				this.online = true;
				this.problem = null;
				this.#attempts = 0;
				break;
			case 'older':
				this.messages = [...message.payload.messages, ...this.messages];
				this.more = message.payload.more;
				this.loadingOlder = false;
				break;
			case 'message':
				this.messages = [...this.messages, message.payload];
				if (this.sending && message.payload.userId === this.#userId && message.payload.text === this.draft.trim()) {
					this.draft = '';
					this.sending = false;
				}
				break;
			case 'error':
				this.problem = message.payload.message;
				this.sending = false;
				this.loadingOlder = false;
				break;
			case 'pong':
				break;
			default:
				message satisfies never;
		}
	}

	#send(message: ClientMessage) {
		if (this.#socket?.readyState === WebSocket.OPEN) this.#socket.send(JSON.stringify(message));
	}

	#ping() {
		if (!this.online) return;
		const sentAt = Date.now();
		this.#send({ type: 'ping', payload: {} });
		setTimeout(() => {
			if (this.online && this.#lastHeard < sentAt) this.#retry();
		}, PONG_MS);
	}

	#retry() {
		if (!this.#active) return;
		this.#hangUp();
		const delay = Math.min(500 * 2 ** this.#attempts, MAX_RETRY_MS);
		this.#attempts++;
		clearTimeout(this.#retryTimer);
		this.#retryTimer = setTimeout(() => void this.#connect(), delay);
	}

	#hangUp() {
		this.online = false;
		this.sending = false;
		this.loadingOlder = false;
		if (!this.#socket) return;
		this.#socket.onopen = this.#socket.onmessage = this.#socket.onclose = null;
		this.#socket.close();
		this.#socket = null;
	}
}
