import type { Bid, ClientMessage, RoomState, ServerMessage } from '@jakechen/arcade-core';

const PING_MS = 10_000;
const PONG_MS = 5_000;
const MAX_RETRY_MS = 8_000;
const FINAL_CLOSE_CODES = [4404, 4409, 4410];

export interface SocketTicket {
	ticket: string;
	url: string;
}

export class RoomConnection {
	room = $state.raw<RoomState | null>(null);
	deadline = $state<number | null>(null);
	online = $state(false);
	problem = $state<string | null>(null);
	ended = $state<string | null>(null);

	readonly #roomId: string;
	readonly #watchUrl: string | null;
	#socket: WebSocket | null = null;
	#stopped = false;
	#attempts = 0;
	#lastHeard = 0;
	#retryTimer: ReturnType<typeof setTimeout> | undefined;
	#pingTimer: ReturnType<typeof setInterval> | undefined;

	constructor(roomId: string, watchUrl: string | null) {
		this.#roomId = roomId;
		this.#watchUrl = watchUrl;
	}

	open() {
		this.#pingTimer = setInterval(() => this.#ping(), PING_MS);
		this.#connect();
	}

	stop() {
		this.#stopped = true;
		clearTimeout(this.#retryTimer);
		clearInterval(this.#pingTimer);
		this.#hangUp();
	}

	start() {
		this.#send({ type: 'start', payload: {} });
	}

	bid({ quantity, face }: Bid) {
		this.#send({ type: 'bid', payload: { quantity, face } });
	}

	challenge() {
		this.#send({ type: 'challenge', payload: {} });
	}

	leave() {
		this.#send({ type: 'leave', payload: {} });
		this.stop();
	}

	#connect() {
		if (this.#watchUrl) this.#openSocket(this.#watchUrl, { type: 'watch', payload: { roomId: this.#roomId } });
		else void this.#connectAsPlayer();
	}

	#openSocket(url: string, firstMessage: ClientMessage) {
		const socket = new WebSocket(url);
		this.#socket = socket;
		socket.onopen = () => this.#send(firstMessage);
		socket.onmessage = (event) => this.#receive(JSON.parse(event.data) as ServerMessage);
		socket.onclose = (event) => this.#closed(event.code);
	}

	async #connectAsPlayer() {
		try {
			const response = await fetch('/ticket', { method: 'POST' });
			if (this.#stopped) return;
			if (response.status === 401) return this.#end('Your login has expired. Log in again to come back to this game.');
			if (!response.ok) return this.#retry();

			const { ticket, url }: SocketTicket = await response.json();
			if (this.#stopped) return;

			this.#openSocket(url, { type: 'authenticate', payload: { ticket } });
		} catch {
			this.#retry();
		}
	}

	#receive(message: ServerMessage) {
		this.#lastHeard = Date.now();

		switch (message.type) {
			case 'authenticated':
				this.#send({ type: 'join', payload: { roomId: this.#roomId } });
				break;
			case 'state':
				this.room = message.payload;
				this.deadline = message.payload.msLeft === null ? null : Date.now() + message.payload.msLeft;
				this.online = true;
				this.problem = null;
				this.#attempts = 0;
				if (message.payload.status === 'finished') this.stop();
				break;
			case 'error':
				this.problem = message.payload.message;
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

	#closed(code: number) {
		if (FINAL_CLOSE_CODES.includes(code)) this.#end(this.problem ?? 'This room has closed.');
		else this.#retry();
	}

	#retry() {
		if (this.#stopped) return;
		this.online = false;
		this.#hangUp();
		const delay = Math.min(500 * 2 ** this.#attempts, MAX_RETRY_MS);
		this.#attempts++;
		clearTimeout(this.#retryTimer);
		this.#retryTimer = setTimeout(() => this.#connect(), delay);
	}

	#end(message: string) {
		this.online = false;
		this.problem = null;
		this.ended = message;
		this.stop();
	}

	#hangUp() {
		if (!this.#socket) return;
		this.#socket.onopen = this.#socket.onmessage = this.#socket.onclose = null;
		this.#socket.close();
		this.#socket = null;
	}
}
