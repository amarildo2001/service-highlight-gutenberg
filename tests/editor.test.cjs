const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const { runInNewContext } = require('node:vm');
const metadata = require('../block.json');
const defaults = Object.fromEntries(Object.entries(metadata.attributes).map(([k, v]) => [k, v.default]));
const node = (tag, props, ...children) => ({ tag, props, children });
const elements = (x) => x && typeof x === 'object' ? [x, ...x.children.flatMap(elements)] : [];
const blockProps = ({ className }) => ({ className: 'wp-block-portfolio-demo-service-highlight ' + className });
const RichText = Object.assign(() => null, { Content: 'RichText.Content' });
let block;
runInNewContext(readFileSync(join(__dirname, '../editor.js'), 'utf8'), { URL, wp: {
  blocks: { registerBlockType(name, settings) { assert.equal(name, metadata.name); block = settings; } },
  blockEditor: { InspectorControls: 'InspectorControls', RichText, useBlockProps: Object.assign(blockProps, { save: blockProps }) },
  components: Object.fromEntries(['PanelBody','SelectControl','TextControl','Notice'].map(x => [x, x])),
  element: { createElement: node, Fragment: 'Fragment' }, i18n: { __: (x) => x },
} });
const save = attrs => block.save({ attributes: { ...defaults, ...attrs } });
test('renders defaults with no link and a semantic heading', () => {
  const nodes = elements(save({}));
  assert.equal(nodes.some(x => x.tag === 'a'), false);
  assert.equal(nodes.some(x => x.props?.tagName === 'h2'), true);
});
test('supports color variation and valid absolute, local and anchor links', () => {
  for (const url of ['https://example.com/learn', '/contact/', '#contact']) {
    const output = save({ tone: 'mist', buttonUrl: url, buttonLabel: ' Contact ' });
    assert.match(output.props.className, /service-highlight--mist/);
    const a = elements(output).find(x => x.tag === 'a');
    assert.equal(a.props.href, url);
    assert.equal(a.children[0], 'Contact');
  }
});
test('omits absent, non-web, malformed or protocol-relative links', () => {
  for (const url of ['', 'javascript:alert(1)', 'data:text/html,hi', '//example.com', '/\\example.com', 'https://', 'https://name@example.com', 'https://exa mple.com']) {
    assert.equal(elements(save({ buttonUrl: url })).some(x => x.tag === 'a'), false, url);
  }
  assert.equal(elements(save({ buttonUrl: '/contact/', buttonLabel: '  ' })).some(x => x.tag === 'a'), false);
});
test('editor wires inline and Inspector controls to attributes', () => {
  const updates = [];
  const nodes = elements(block.edit({ attributes: { ...defaults, buttonUrl: 'invalid' }, setAttributes: v => updates.push(v) }));
  nodes.find(n => n.tag === RichText && n.props.tagName === 'h2').props.onChange('Updated');
  nodes.find(n => n.tag === 'SelectControl').props.onChange('mist');
  nodes.find(n => n.tag === 'TextControl' && n.props.label === 'Button link').props.onChange('/contact/');
  assert.equal(JSON.stringify(updates), JSON.stringify([{ heading: 'Updated' }, { tone: 'mist' }, { buttonUrl: '/contact/' }]));
  assert.ok(nodes.some(n => n.tag === 'Notice'));
});
