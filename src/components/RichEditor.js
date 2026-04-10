'use client';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Link from '@tiptap/extension-link';
import { useEffect } from 'react';

const btnStyle = (active) => ({
  padding: '4px 10px',
  border: 'none',
  borderRadius: '6px',
  cursor: 'pointer',
  fontSize: '13px',
  fontFamily: 'Georgia, serif',
  background: active ? '#3a3a3a' : 'transparent',
  color: active ? 'white' : '#6b6560',
});

export default function RichEditor({ content, onChange }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      Link.configure({ openOnClick: false }),
    ],
    content: content || '',
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        style: [
          'min-height: 120px',
          'padding: 12px 14px',
          'outline: none',
          'font-family: Georgia, serif',
          'font-size: 14px',
          'line-height: 1.7',
          'color: #3a3a3a',
        ].join(';'),
      },
    },
  });

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content || '');
    }
  }, [content, editor]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!editor) return null;

  return (
    <div style={{ border: '1px solid #e8e4df', borderRadius: '10px', background: '#faf9f7', overflow: 'hidden' }}>
      <div style={{ display: 'flex', gap: '2px', flexWrap: 'wrap', padding: '8px 10px', borderBottom: '1px solid #e8e4df', background: '#f5f2ee' }}>
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} style={btnStyle(editor.isActive('bold'))}><b>B</b></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} style={btnStyle(editor.isActive('italic'))}><i>I</i></button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} style={btnStyle(editor.isActive('underline'))}><u>U</u></button>
        <span style={{ width: '1px', background: '#e8e4df', margin: '2px 4px' }} />
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} style={btnStyle(editor.isActive('bulletList'))}>• список</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} style={btnStyle(editor.isActive('orderedList'))}>1. список</button>
        <span style={{ width: '1px', background: '#e8e4df', margin: '2px 4px' }} />
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} style={btnStyle(editor.isActive('blockquote'))}>❝</button>
        <span style={{ width: '1px', background: '#e8e4df', margin: '2px 4px' }} />
        <button type="button" onClick={() => editor.chain().focus().undo().run()} style={btnStyle(false)}>↩</button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} style={btnStyle(false)}>↪</button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
