import {Prism} from 'prism-react-renderer';
import CodeBlock from '@theme-original/CodeBlock';
import addLanguages from '@theme/prism-include-languages';

// The highlighter loads with the code it colours (plugins/code-colours.ts), so this is where it learns the languages.
addLanguages(Prism);

export default CodeBlock;
