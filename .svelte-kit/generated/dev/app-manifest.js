// empty during dev
export const immutable = [];
export const prerendered = [];

export const assets = [
	{"path":"images/2048-preview.svg"},
	{"path":"images/arcade-cabinet.avif"},
	{"path":"images/battleship-preview.svg"},
	{"path":"images/crossword-preview.png"},
	{"path":"images/favicon.svg"},
	{"path":"images/images.jpg"},
	{"path":"images/liars-dice-preview.svg"},
	{"path":"robots.txt"}
];

export const routes = [
	{"id":"/","page":true,"endpoint":false},
	{"id":"/2048","page":true,"endpoint":false},
	{"id":"/about","page":true,"endpoint":false},
	{"id":"/chat","page":true,"endpoint":false},
	{"id":"/contact","page":true,"endpoint":false},
	{"id":"/crossword","page":true,"endpoint":false},
	{"id":"/games/battleship","page":true,"endpoint":false},
	{"id":"/games/battleship/[id]","page":true,"endpoint":false},
	{"id":"/games/battleship/[id]/version","page":false,"endpoint":true},
	{"id":"/games/liars-dice","page":true,"endpoint":false},
	{"id":"/games/liars-dice/[id]","page":true,"endpoint":false},
	{"id":"/high-score","page":true,"endpoint":false},
	{"id":"/login","page":true,"endpoint":false},
	{"id":"/logout","page":true,"endpoint":false},
	{"id":"/register","page":true,"endpoint":false},
	{"id":"/ticket","page":false,"endpoint":true},
	{"id":"/wake","page":false,"endpoint":true}
];