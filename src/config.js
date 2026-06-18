import { h, render } from 'https://esm.sh/preact';
import htm from 'https://esm.sh/htm';

// Vincula o htm ao "h" do Preact
const html = htm.bind(h);

export { html, render };