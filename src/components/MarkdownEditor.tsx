import { useTheme } from '../context/ThemeContext';
import {
  MDXEditor,
  headingsPlugin,
  listsPlugin,
  quotePlugin,
  markdownShortcutPlugin,
  diffSourcePlugin,
  tablePlugin,
  DiffSourceToggleWrapper,
  UndoRedo,
  BoldItalicUnderlineToggles,
  CodeToggle,
  InsertCodeBlock,
  InsertTable,
  StrikeThroughSupSubToggles,
  ListsToggle,
  HighlightToggle,
  toolbarPlugin,
  MDXEditorMethods,
  codeBlockPlugin,
  codeMirrorPlugin,
  thematicBreakPlugin,
  linkPlugin,
  linkDialogPlugin,
  imagePlugin,
  frontmatterPlugin,
} from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import { useRef } from 'react';

interface MarkDownEditorProps {
  description: string;
  onChange?: (value: string) => void;
  readonly?: boolean;
}

export default function MarkdownEditor({
  description,
  readonly = true,
  onChange,
}: MarkDownEditorProps): React.ReactNode {
  const { effectiveMode } = useTheme();
  const ref = useRef<MDXEditorMethods>(null);

  const encodeMarkdown = (value: string): string => {
    return value.replace(/</g, '&lt;');
  };

  const toolbar = toolbarPlugin({
    toolbarClassName: 'my-classname',
    toolbarContents: (): React.ReactNode => (
      <>
        <DiffSourceToggleWrapper>
          <UndoRedo />
          <BoldItalicUnderlineToggles />
          <CodeToggle />
          <InsertCodeBlock />
          <InsertTable />
          <StrikeThroughSupSubToggles />
          <ListsToggle />
          <HighlightToggle />
        </DiffSourceToggleWrapper>
      </>
    ),
  });
  const codeBlockLanguages = [
    'js',
    'java',
    'python',
    'css',
    'html',
    'json',
    'bash',
    'xml',
    'yaml',
    'txt',
    'text',
    '',
  ];

  return (
    <MDXEditor
      ref={ref}
      className={effectiveMode === 'dark' ? 'dark-theme' : ''} //uses dark theme of mdx editor
      markdown={encodeMarkdown(description)}
      onChange={onChange}
      readOnly={readonly}
      plugins={[
        headingsPlugin(),
        listsPlugin(),
        quotePlugin(),
        thematicBreakPlugin(),
        frontmatterPlugin(),
        linkPlugin(),
        linkDialogPlugin(),
        imagePlugin(),
        codeBlockPlugin({ defaultCodeBlockLanguage: 'js' }),
        codeMirrorPlugin({
          codeBlockLanguages: codeBlockLanguages.reduce<Record<string, string>>(
            (acc, language) => {
              acc[language] = language;
              return acc;
            },
            {},
          ),
        }),
        diffSourcePlugin(),
        tablePlugin(),
        markdownShortcutPlugin(),
        ...(!readonly ? [toolbar] : []),
      ]}
      contentEditableClassName='prose'
    />
  );
}
