import * as Vue from 'vue/dist/vue.esm-bundler.js';
import { mountWrapped } from './app.js';
import report from './wrapped-2026.json';
import content from './content.json';
import './styles.css';

mountWrapped(Vue, report, content);
