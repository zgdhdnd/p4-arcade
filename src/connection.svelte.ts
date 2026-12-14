import type { ClientMessage, RoomView, ServerMessage } from '@jakechen/arcade-core';

const TOKEN_KEY = 'liars-dice-token';
const SESSION_OVER = 4001;
const QUIET_MS = 12_000;
const RETRY_MS = 1_000;

export class Connection {
	status = $state<'loggedOut' | 'connecting' | 'online'>('loggedOut');
	name = $state('');
	room = $state.raw<RoomView | null>(null);
	error = $state('');

	#socket: WebSocket | null = null;
	#lastHeard = 0;
	#retry = 0;
	#watch = 0;

	start(): void {
		this.#watch = window.setInterval(() => this.#checkQuiet(), 2_000);
		this.#resume();
	}

	stop(): void {
		clearInterval(this.#watch);
		this.#drop();
	}

	login(name: string): void {
		this.#connect({ type: 'login', payload: { name } });
	}

	send(message: ClientMessage): void {
		this.error = '';
		if (this.#socket?.readyState === WebSocket.OPEN) this.#socket.send(JSON.stringify(message));
	}

	#resume(): void {
		const token = sessionStorage.getItem(TOKEN_KEY);
		if (token) this.#connect({ type: 'resume', payload: { token } });
	}

	#connect(first: ClientMessage): void {
		this.#drop();
		this.status = 'connecting';
		const socket = new WebSocket(`${location.origin.replace('http', 'ws')}/ws`);
		this.#socket = socket;
		this.#lastHeard = Date.now();

		socket.onopen = () => socket.send(JSON.stringify(first));
		socket.onmessage = (event) => this.#receive(JSON.parse(event.data));
		socket.onclose = (event) => this.#lost(event);
	}

	#drop(): void {
		clearTimeout(this.#retry);
		if (!this.#socket) return;
		this.#socket.onclose = null;
		this.#socket.onmessage = null;
		this.#socket.close();
		this.#socket = null;
	}

	#receive(message: ServerMessage): void {
		this.#lastHeard = Date.now();
		switch (message.type) {
			case 'welcome':
				sessionStorage.setItem(TOKEN_KEY, message.payload.token);
				this.name = message.payload.name;
				this.status = 'online';
				this.error = '';
				return;
			case 'room':
				this.room = message.payload.room;
				return;
			case 'error':
				this.error = message.payload.message;
				return;
			case 'ping':
				this.#socket?.send(JSON.stringify({ type: 'pong', payload: {} }));
				return;
			default:
				return message satisfies never;
		}
	}

	#lost(event?: CloseEvent): void {
		this.#drop();
		if (event?.code === SESSION_OVER) sessionStorage.removeItem(TOKEN_KEY);

		if (sessionStorage.getItem(TOKEN_KEY)) {
			this.status = 'connecting';
			this.#retry = window.setTimeout(() => this.#resume(), RETRY_MS);
		} else {
			this.status = 'loggedOut';
			this.room = null;
			this.error = event?.reason || "Can't reach the server. Is arcade-api running?";
		}
	}

	#checkQuiet(): void {
		if (this.#socket && Date.now() - this.#lastHeard > QUIET_MS) this.#lost();
	}
}
