import type { HandleClientError } from '@sveltejs/kit/hooks';

export const handleError: HandleClientError = ({ error }) => {
	console.error(error);
	// The layout never mounts if the first load fails, so remove app.html's spinner here.
	document.getElementById('loading')?.remove();
};
