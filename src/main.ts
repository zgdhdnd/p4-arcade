import { mount } from 'svelte';
import './app.css';
import App from './App.svelte';
import Online from './Online.svelte';

const page = location.search === '?online' ? Online : App;

mount(page, { target: document.querySelector('#app')! });
