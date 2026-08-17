import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@react-router/node";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse } from "react-router";
import { isbot } from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { jsx, jsxs } from "react/jsx-runtime";
import * as React from "react";
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
//#endregion
//#region node_modules/@react-router/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, routerContext, loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	return new Promise((resolve, reject) => {
		let shellRendered = false;
		let userAgent = request.headers.get("user-agent");
		let readyOption = userAgent && isbot(userAgent) || routerContext.isSpaMode ? "onAllReady" : "onShellReady";
		let timeoutId = setTimeout(() => abort(), 6e3);
		const { pipe, abort } = renderToPipeableStream(/* @__PURE__ */ jsx(ServerRouter, {
			context: routerContext,
			url: request.url
		}), {
			[readyOption]() {
				shellRendered = true;
				const body = new PassThrough({ final(callback) {
					clearTimeout(timeoutId);
					timeoutId = void 0;
					callback();
				} });
				const stream = createReadableStreamFromReadable(body);
				responseHeaders.set("Content-Type", "text/html");
				pipe(body);
				resolve(new Response(stream, {
					headers: responseHeaders,
					status: responseStatusCode
				}));
			},
			onShellError(error) {
				reject(error);
			},
			onError(error) {
				responseStatusCode = 500;
				if (shellRendered) console.error(error);
			}
		});
	});
}
//#endregion
//#region app/root.tsx
var root_exports = /* @__PURE__ */ __exportAll({
	ErrorBoundary: () => ErrorBoundary,
	Layout: () => Layout,
	default: () => root_default,
	links: () => links
});
var links = () => [
	{
		rel: "preconnect",
		href: "https://fonts.googleapis.com"
	},
	{
		rel: "preconnect",
		href: "https://fonts.gstatic.com",
		crossOrigin: "anonymous"
	},
	{
		rel: "stylesheet",
		href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap"
	}
];
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "pt-BR",
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {})
		] }), /* @__PURE__ */ jsxs("body", { children: [
			children,
			/* @__PURE__ */ jsx(ScrollRestoration, {}),
			/* @__PURE__ */ jsx(Scripts, {})
		] })]
	});
}
var root_default = UNSAFE_withComponentProps(function App() {
	return /* @__PURE__ */ jsx(Outlet, {});
});
var ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary({ error }) {
	let message = "Ops!";
	let details = "Algo inesperado aconteceu.";
	let stack;
	if (isRouteErrorResponse(error)) {
		message = error.status === 404 ? "404" : "Erro";
		details = error.status === 404 ? "A pagina solicitada nao foi encontrada." : error.statusText || details;
	}
	return /* @__PURE__ */ jsxs("main", {
		className: "error-shell",
		children: [
			/* @__PURE__ */ jsx("h1", { children: message }),
			/* @__PURE__ */ jsx("p", { children: details }),
			stack
		]
	});
});
//#endregion
//#region app/routes/home.tsx
var home_exports = /* @__PURE__ */ __exportAll({
	default: () => home_default,
	meta: () => meta
});
var MAX_ATTEMPTS = 6;
var WORD_LENGTH = 5;
var STORAGE_KEY = "worst-wordle-game";
var KEY_ROWS = [
	"QWERTYUIOP",
	"ASDFGHJKL",
	"ZXCVBNM"
];
function meta(_) {
	return [{ title: "Worst Wordle" }, {
		name: "description",
		content: "Um jogo de palavras simples inspirado no term.ooo."
	}];
}
var home_default = UNSAFE_withComponentProps(function Home() {
	const [gameId, setGameId] = React.useState(null);
	const [guesses, setGuesses] = React.useState([]);
	const [currentGuess, setCurrentGuess] = React.useState("");
	const [keyboard, setKeyboard] = React.useState({});
	const [gameOver, setGameOver] = React.useState(false);
	const [won, setWon] = React.useState(null);
	const [message, setMessage] = React.useState("Preparando jogo...");
	const [messageTone, setMessageTone] = React.useState("info");
	const [loading, setLoading] = React.useState(false);
	async function startGame() {
		setLoading(true);
		setMessageTone("info");
		setMessage("Criando uma partida nova...");
		try {
			const response = await fetch("/wordle", { method: "POST" });
			if (!response.ok) throw new Error(await readApiError(response));
			const data = await response.json();
			setGameId(data.id);
			setGuesses([]);
			setCurrentGuess("");
			setKeyboard({});
			setGameOver(false);
			setWon(null);
			setMessage("Jogo pronto. Digite uma palavra de 5 letras.");
			setMessageTone("info");
			localStorage.removeItem(STORAGE_KEY);
		} catch (error) {
			setMessageTone("error");
			setMessage(`Nao consegui iniciar o jogo. Confira se o backend esta rodando na porta 8086. ${formatError(error)}`);
		} finally {
			setLoading(false);
		}
	}
	async function submitGuess() {
		if (loading || gameOver) return;
		if (currentGuess.length !== WORD_LENGTH) {
			setMessageTone("error");
			setMessage("A palavra precisa ter 5 letras.");
			return;
		}
		const activeGameId = gameId;
		if (!activeGameId) {
			await startGame();
			setMessageTone("error");
			setMessage("Tente enviar a palavra novamente.");
			return;
		}
		setLoading(true);
		setMessageTone("info");
		setMessage("Conferindo palavra...");
		try {
			const response = await fetch(`/wordle/guess/${activeGameId}`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ guess: currentGuess })
			});
			if (!response.ok) throw new Error(await readApiError(response));
			const result = await response.json();
			const states = getTileStates(currentGuess, result);
			const nextGuesses = [...guesses, {
				word: currentGuess,
				states
			}];
			const nextKeyboard = updateKeyboard(keyboard, currentGuess, states);
			setGuesses(nextGuesses);
			setKeyboard(nextKeyboard);
			setCurrentGuess("");
			setGameOver(result.gameFinished);
			setWon(result.won);
			if (result.gameFinished && result.won) {
				setMessageTone("success");
				setMessage("Boa. Palavra certa!");
			} else if (result.gameFinished) {
				setMessageTone("error");
				setMessage("Fim de jogo. Tente uma nova partida.");
			} else {
				setMessageTone("info");
				setMessage(`${MAX_ATTEMPTS - result.attemptNumber} tentativas restantes.`);
			}
			saveGame({
				gameId: activeGameId,
				guesses: nextGuesses,
				gameOver: result.gameFinished,
				won: result.won,
				keyboard: nextKeyboard
			});
		} catch (error) {
			setMessageTone("error");
			setMessage(formatGuessError(error));
		} finally {
			setLoading(false);
		}
	}
	function handleKey(key) {
		if (loading || gameOver) return;
		if (key === "ENTER") {
			submitGuess();
			return;
		}
		if (key === "BACKSPACE") {
			setCurrentGuess((guess) => guess.slice(0, -1));
			return;
		}
		const normalizedKey = normalizeLetter(key);
		if (!normalizedKey || currentGuess.length >= WORD_LENGTH) return;
		setCurrentGuess((guess) => `${guess}${normalizedKey}`);
	}
	React.useEffect(() => {
		const savedGame = loadSavedGame();
		if (savedGame) {
			setGameId(savedGame.gameId);
			setGuesses(savedGame.guesses);
			setKeyboard(savedGame.keyboard);
			setGameOver(savedGame.gameOver);
			setWon(savedGame.won);
			setMessageTone(savedGame.gameOver && savedGame.won ? "success" : "info");
			setMessage(savedGame.gameOver ? savedGame.won ? "Partida restaurada: voce venceu." : "Partida restaurada: fim de jogo." : "Partida restaurada. Continue tentando.");
			return;
		}
		startGame();
	}, []);
	React.useEffect(() => {
		function onKeyDown(event) {
			if (event.ctrlKey || event.metaKey || event.altKey) return;
			if (event.key === "Enter") {
				event.preventDefault();
				handleKey("ENTER");
				return;
			}
			if (event.key === "Backspace") {
				event.preventDefault();
				handleKey("BACKSPACE");
				return;
			}
			if (event.key.length === 1) {
				const normalizedKey = normalizeLetter(event.key);
				if (normalizedKey) {
					event.preventDefault();
					handleKey(normalizedKey);
				}
			}
		}
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		currentGuess,
		gameOver,
		loading,
		keyboard,
		guesses,
		gameId
	]);
	const boardRows = buildBoardRows(guesses, currentGuess, gameOver);
	return /* @__PURE__ */ jsxs("main", {
		className: "game-shell",
		children: [/* @__PURE__ */ jsxs("section", {
			className: "hero-panel",
			"aria-labelledby": "game-title",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "hero-copy",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "eyebrow",
						children: "Worst Wordle"
					}),
					/* @__PURE__ */ jsx("h1", {
						id: "game-title",
						children: "Descubra a palavra do dia."
					}),
					/* @__PURE__ */ jsx("p", { children: "Seis tentativas, cinco letras e um visual calmo inspirado no term.ooo. Verde marca a letra certa no lugar certo; amarelo indica que a letra existe na palavra." })
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "stats-card",
				"aria-label": "Resumo da partida",
				children: [
					/* @__PURE__ */ jsx("span", { children: "Tentativas" }),
					/* @__PURE__ */ jsxs("strong", { children: [
						guesses.length,
						"/",
						MAX_ATTEMPTS
					] }),
					/* @__PURE__ */ jsx("small", { children: gameOver ? won ? "Vitoria" : "Encerrado" : "Em andamento" })
				]
			})]
		}), /* @__PURE__ */ jsxs("section", {
			className: "game-card",
			"aria-label": "Area do jogo",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "game-toolbar",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("span", {
						className: "label",
						children: "Partida"
					}), /* @__PURE__ */ jsx("strong", { children: gameId ? gameId.slice(0, 8) : "aguardando" })] }), /* @__PURE__ */ jsx("button", {
						className: "new-game-button",
						type: "button",
						onClick: () => void startGame(),
						children: "Novo jogo"
					})]
				}),
				/* @__PURE__ */ jsx("p", {
					className: `game-message ${messageTone}`,
					"aria-live": "polite",
					children: loading ? "Carregando..." : message
				}),
				/* @__PURE__ */ jsx("div", {
					className: "board",
					"aria-label": "Tabuleiro de tentativas",
					children: boardRows.map((row, rowIndex) => /* @__PURE__ */ jsx("div", {
						className: "board-row",
						children: row.map((tile, tileIndex) => /* @__PURE__ */ jsx("span", {
							className: `tile ${tile.state}`,
							"aria-label": tile.letter || "vazio",
							children: tile.letter
						}, `tile-${rowIndex}-${tileIndex}`))
					}, `row-${rowIndex}`))
				}),
				/* @__PURE__ */ jsx("div", {
					className: "keyboard",
					"aria-label": "Teclado virtual",
					children: KEY_ROWS.map((row, rowIndex) => /* @__PURE__ */ jsxs("div", {
						className: "keyboard-row",
						children: [
							rowIndex === 2 && /* @__PURE__ */ jsx("button", {
								className: "key wide",
								type: "button",
								onClick: () => handleKey("ENTER"),
								disabled: loading || gameOver,
								children: "Enviar"
							}),
							row.split("").map((letter) => /* @__PURE__ */ jsx("button", {
								className: `key ${keyboard[letter] ?? ""}`,
								type: "button",
								onClick: () => handleKey(letter),
								disabled: loading || gameOver,
								children: letter
							}, letter)),
							rowIndex === 2 && /* @__PURE__ */ jsx("button", {
								className: "key wide",
								type: "button",
								onClick: () => handleKey("BACKSPACE"),
								disabled: loading || gameOver,
								"aria-label": "Apagar letra",
								children: "Apagar"
							})
						]
					}, row))
				})
			]
		})]
	});
});
function buildBoardRows(guesses, currentGuess, gameOver) {
	return Array.from({ length: MAX_ATTEMPTS }, (_, rowIndex) => {
		const submittedGuess = guesses[rowIndex];
		if (submittedGuess) return Array.from({ length: WORD_LENGTH }, (_, tileIndex) => ({
			letter: submittedGuess.word[tileIndex] ?? "",
			state: submittedGuess.states[tileIndex] ?? "absent"
		}));
		if (!gameOver && rowIndex === guesses.length) return Array.from({ length: WORD_LENGTH }, (_, tileIndex) => {
			const letter = currentGuess[tileIndex] ?? "";
			return {
				letter,
				state: letter ? "filled" : "empty"
			};
		});
		return Array.from({ length: WORD_LENGTH }, () => ({
			letter: "",
			state: "empty"
		}));
	});
}
function getTileStates(guess, result) {
	const existingLetters = new Set(result.existsInWord.map((letter) => letter.toUpperCase()));
	return guess.split("").map((letter, index) => {
		if (result.correctPosition[index]) return "correct";
		if (existingLetters.has(letter)) return "present";
		return "absent";
	});
}
function updateKeyboard(currentKeyboard, guess, states) {
	const nextKeyboard = { ...currentKeyboard };
	guess.split("").forEach((letter, index) => {
		const nextState = states[index];
		const currentState = nextKeyboard[letter];
		if (!currentState || stateRank(nextState) > stateRank(currentState)) nextKeyboard[letter] = nextState;
	});
	return nextKeyboard;
}
function stateRank(state) {
	if (state === "correct") return 3;
	if (state === "present") return 2;
	if (state === "absent") return 1;
	return 0;
}
function normalizeLetter(key) {
	const normalized = key.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
	return /^[A-Z]$/.test(normalized) ? normalized : "";
}
function saveGame(game) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
}
function loadSavedGame() {
	const rawGame = localStorage.getItem(STORAGE_KEY);
	if (!rawGame) return null;
	try {
		return JSON.parse(rawGame);
	} catch {
		localStorage.removeItem(STORAGE_KEY);
		return null;
	}
}
async function readApiError(response) {
	if (response.headers.get("content-type")?.includes("application/json")) {
		const data = await response.json();
		return data.message ?? data.error ?? "Erro inesperado da API.";
	}
	return await response.text() || "Erro inesperado da API.";
}
function formatGuessError(error) {
	const message = formatError(error);
	if (message.toLowerCase().includes("invalid word")) return "Essa palavra nao esta na lista do jogo.";
	if (message.toLowerCase().includes("already finished")) return "Essa partida ja foi encerrada. Comece um novo jogo.";
	return `Nao consegui enviar a palavra. ${message}`;
}
function formatError(error) {
	return error instanceof Error ? error.message : "Tente novamente.";
}
//#endregion
//#region \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-MdkQHmwe.js",
		"imports": ["/assets/jsx-runtime-9DXhWUXR.js", "/assets/errorBoundaries-BAoyOSvd.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": true,
			"module": "/assets/root-BbKWpVkg.js",
			"imports": ["/assets/jsx-runtime-9DXhWUXR.js", "/assets/errorBoundaries-BAoyOSvd.js"],
			"css": ["/assets/root-C2NKBAKD.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-COcpRjCa.js",
			"imports": ["/assets/jsx-runtime-9DXhWUXR.js"],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-c7a5a267.js",
	"version": "c7a5a267",
	"sri": void 0
};
//#endregion
//#region \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = true;
var isSpaMode = false;
var prerender = [];
var routeDiscovery = {
	"mode": "lazy",
	"manifestPath": "/__manifest"
};
var publicPath = "/";
var entry = { module: entry_server_node_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	}
};
var allowedActionOrigins = false;
//#endregion
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr };
