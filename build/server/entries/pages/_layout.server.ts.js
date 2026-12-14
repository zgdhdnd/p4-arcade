// src/routes/+layout.server.ts
var load = ({ locals }) => ({ user: locals.user && {
	id: locals.user.id,
	username: locals.user.username
} });
export { load };

//# sourceMappingURL=_layout.server.ts.js.map