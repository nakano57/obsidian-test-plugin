import { Plugin } from 'obsidian';

export default class MarkdownHeadingDisplayPlugin extends Plugin {
	async onload() {
		console.log('Loading Markdown Heading Display Plugin');

		// CSSを追加して見出し記号を常に表示
		this.addCssStyles();
	}

	onunload() {
		console.log('Unloading Markdown Heading Display Plugin');
		// スタイルを削除
		const style = document.getElementById('markdown-heading-display-styles');
		if (style) {
			style.remove();
		}
	}

	addCssStyles() {
		const style = document.createElement('style');
		style.id = 'markdown-heading-display-styles';
		style.textContent = `
			/* 見出し記号を常に表示 */
			.cm-formatting-header {
				display: inline !important;
				opacity: 0.5;
				color: var(--text-muted);
				font-weight: normal;
				margin-right: 0.25em;
			}

			/* ライブプレビューモードでも見出し記号を表示 */
			.markdown-source-view.mod-cm6 .cm-line .cm-formatting-header {
				display: inline !important;
			}

			/* 読み取りモードでも見出し記号を表示 */
			.markdown-preview-view h1::before { content: "# "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }
			.markdown-preview-view h2::before { content: "## "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }
			.markdown-preview-view h3::before { content: "### "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }
			.markdown-preview-view h4::before { content: "#### "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }
			.markdown-preview-view h5::before { content: "##### "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }
			.markdown-preview-view h6::before { content: "###### "; opacity: 0.5; color: var(--text-muted); font-weight: normal; }

			/* 各見出しレベルでの記号の透明度調整（オプション） */
			.cm-header-1 .cm-formatting-header { opacity: 0.7; font-weight: bold; }
			.cm-header-2 .cm-formatting-header { opacity: 0.65; }
			.cm-header-3 .cm-formatting-header { opacity: 0.6; }
			.cm-header-4 .cm-formatting-header { opacity: 0.55; }
			.cm-header-5 .cm-formatting-header { opacity: 0.5; }
			.cm-header-6 .cm-formatting-header { opacity: 0.45; }
		`;
		document.head.appendChild(style);
	}
}
