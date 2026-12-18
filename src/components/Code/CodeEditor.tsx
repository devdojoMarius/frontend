import { ReactNode } from 'react';
import { useTheme } from '../../context/ThemeContext';
import AceEditor from 'react-ace';

import 'ace-builds/src-noconflict/ext-language_tools';
import 'ace-builds/src-noconflict/mode-java';

import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/theme-dracula';
import 'ace-builds/src-noconflict/theme-github_dark';
import 'ace-builds/src-noconflict/theme-twilight';
import 'ace-builds/src-noconflict/theme-tomorrow_night';
import 'ace-builds/src-noconflict/theme-github';
import 'ace-builds/src-noconflict/theme-chrome';
import 'ace-builds/src-noconflict/theme-xcode';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language?: string;
}

export default function CodeEditor({
  value,
  onChange,
  language = 'java',
}: CodeEditorProps): ReactNode {
  const { codeTheme, fontSize } = useTheme();

  let fontSizeNumber;

  switch (fontSize) {
    case 'medium':
      fontSizeNumber = 14;
      break;
    case 'large':
      fontSizeNumber = 18;
      break;
    default:
      fontSizeNumber = 12;
      break;
  }

  return (
    <AceEditor
      mode={language}
      theme={codeTheme}
      width='100%'
      height='100%'
      value={value}
      onChange={(v) => {
        onChange(v);
      }}
      enableBasicAutocompletion
      enableLiveAutocompletion
      enableSnippets
      setOptions={{
        showLineNumbers: true,
        tabSize: 2,
      }}
      fontSize={fontSizeNumber}
    />
  );
}
