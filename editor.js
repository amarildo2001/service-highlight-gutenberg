/* global wp */
'use strict';
(function ({ blocks, blockEditor, components, element, i18n }) {

	const { registerBlockType } = blocks;
	const { InspectorControls, RichText, useBlockProps } = blockEditor;
	const { PanelBody, SelectControl, TextControl, Notice } = components;
	const { createElement: el, Fragment } = element;
	const { __ } = i18n;
	const name = 'portfolio-demo/service-highlight';
	const tr = (text) => __(text, 'service-highlight');

	function cleanLink(input) {
		const value = (input || '').trim();
		if (!value || /[\s\u0000-\u001f\u007f\\]/u.test(value)) return '';
		if (/^\/(?!\/)/.test(value) || /^#[\w.-]+$/u.test(value)) return value;
		if (!/^https?:\/\//i.test(value)) return '';
		try {
			const parsed = new URL(value);
			return parsed.hostname && !parsed.username && !parsed.password ? value : '';
		} catch (_) {
			return '';
		}
	}

	function classes(tone) {
		return 'service-highlight service-highlight--' + (tone === 'mist' ? 'mist' : 'ink');
	}

	const edit = ({ attributes, setAttributes }) => {
		const { eyebrow, heading, summary, buttonLabel, buttonUrl, tone } = attributes;
		const url = cleanLink(buttonUrl);
		const wrapper = useBlockProps({ className: classes(tone) });
		const field = (key, value, tagName, className, placeholder, allowedFormats = []) =>
			el(RichText, { tagName, className, value, placeholder: tr(placeholder), allowedFormats, 'aria-label': tr(placeholder), onChange: (next) => setAttributes({ [key]: next }) });

		return el(Fragment, null,
			el(InspectorControls, null,
				el(PanelBody, { title: tr('Service Highlight settings') },
					el(SelectControl, { label: tr('Color theme'), value: tone, options: [
						{ label: tr('Ink'), value: 'ink' },
						{ label: tr('Mist'), value: 'mist' },
					], onChange: (next) => setAttributes({ tone: next }) }),
					el(TextControl, { label: tr('Button text'), value: buttonLabel, onChange: (next) => setAttributes({ buttonLabel: next }) }),
					el(TextControl, {
						label: tr('Button link'), value: buttonUrl,
						help: tr('Use a full web address, a path like /contact/, or an anchor like #contact. Leave blank to hide the button.'),
						onChange: (next) => setAttributes({ buttonUrl: next }),
					}),
					buttonUrl.trim() && !url ? el(Notice, { status: 'warning', isDismissible: false }, tr('Enter a valid web address, site path, or anchor.')) : null
				)
			),
			el('div', wrapper,
				field('eyebrow', eyebrow, 'p', 'service-highlight__eyebrow', 'Short label'),
				field('heading', heading, 'h2', 'service-highlight__heading', 'Service heading'),
				field('summary', summary, 'p', 'service-highlight__summary', 'Service description', ['core/bold', 'core/italic']),
				url && buttonLabel.trim() ? el('span', { className: 'service-highlight__button' }, buttonLabel.trim()) : null
			)
		);
	};

	const save = ({ attributes }) => {
		const { eyebrow, heading, summary, buttonLabel, buttonUrl, tone } = attributes;
		const url = cleanLink(buttonUrl);
		const wrapper = useBlockProps.save({ className: classes(tone) });
		return el('div', wrapper,
			eyebrow ? el(RichText.Content, { tagName: 'p', className: 'service-highlight__eyebrow', value: eyebrow }) : null,
			heading ? el(RichText.Content, { tagName: 'h2', className: 'service-highlight__heading', value: heading }) : null,
			summary ? el(RichText.Content, { tagName: 'p', className: 'service-highlight__summary', value: summary }) : null,
			url && buttonLabel.trim() ? el('a', { className: 'service-highlight__button', href: url }, buttonLabel.trim()) : null
		);
	};

	// WordPress supplies metadata registered by PHP; these are the client behaviors.
	registerBlockType(name, { edit, save });
})(wp);
