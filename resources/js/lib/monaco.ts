export function onMountForIntl(editor, editorRef) {
    editorRef.current = editor;
    // Configurar resaltado personalizado para traducciones con colores nativos de Monaco
    let decorationIds = [];
    const updateDecorations = () => {
        const model = editor.getModel();
        if (!model) return;
        const text = model.getValue();
        const regex = /t\('(.*?)','(.*?)'\)/g;
        const decorations = [];
        let match;
        while ((match = regex.exec(text)) !== null) {
            const fullStart = match.index;
            const fullEnd = match.index + match[0].length;
            // Calculate positions for highlighting
            const tStart = fullStart;
            const tEnd = fullStart + 2; // "t("
            const firstQuoteStart = fullStart + 2; // Start of '
            const firstTextEnd = fullStart + 3 + match[1].length; // End of Spanish text
            const separatorStart = firstTextEnd; // Start of ','
            const separatorEnd = separatorStart + 3; // End of ','
            const secondTextStart = separatorEnd; // Start of English text
            const closingEnd = fullEnd; // End of entire match
            // Decoración para "t(" - color gris
            decorations.push({
                range: {
                    startLineNumber: model.getPositionAt(tStart).lineNumber,
                    startColumn: model.getPositionAt(tStart).column,
                    endLineNumber: model.getPositionAt(tEnd).lineNumber,
                    endColumn: model.getPositionAt(tEnd).column,
                },
                options: {
                    inlineClassName: 'translation-prefix-inline',
                    hoverMessage: { value: '🌐 Translation function' },
                },
            });
            // Decoración para la primera comilla y texto español - color verde
            decorations.push({
                range: {
                    startLineNumber: model.getPositionAt(firstQuoteStart).lineNumber,
                    startColumn: model.getPositionAt(firstQuoteStart).column,
                    endLineNumber: model.getPositionAt(firstTextEnd).lineNumber,
                    endColumn: model.getPositionAt(firstTextEnd).column,
                },
                options: {
                    inlineClassName: 'translation-spanish-inline',
                    hoverMessage: { value: '🌐 🇪🇸 Spanish text' },
                },
            });
            // Decoración para separador "','" - color gris
            decorations.push({
                range: {
                    startLineNumber: model.getPositionAt(separatorStart).lineNumber,
                    startColumn: model.getPositionAt(separatorStart).column,
                    endLineNumber: model.getPositionAt(separatorEnd).lineNumber,
                    endColumn: model.getPositionAt(separatorEnd).column,
                },
                options: {
                    inlineClassName: 'translation-separator-inline',
                },
            });

            // Decoración para texto inglés y comilla final - color azul
            decorations.push({
                range: {
                    startLineNumber: model.getPositionAt(secondTextStart).lineNumber,
                    startColumn: model.getPositionAt(secondTextStart).column,
                    endLineNumber: model.getPositionAt(closingEnd).lineNumber,
                    endColumn: model.getPositionAt(closingEnd).column,
                },
                options: {
                    inlineClassName: 'translation-english-inline',
                    hoverMessage: { value: '🌐 🇺🇸 English text' },
                },
            });
        }

        // Aplicar nuevas decoraciones
        decorationIds = editor.deltaDecorations(decorationIds, decorations);
    };

    // Actualizar decoraciones al cambiar el contenido
    editor.onDidChangeModelContent(updateDecorations);

    // Actualizar decoraciones inicialmente
    setTimeout(updateDecorations, 100);

    // Inyectar estilos CSS específicos para Monaco Editor
    if (!document.getElementById('monaco-translation-styles')) {
        const style = document.createElement('style');
        style.id = 'monaco-translation-styles';
        style.textContent = `
                        .monaco-editor .translation-prefix-inline {
                            color: #676e95 !important;
                            font-weight: 600 !important;
                            text-shadow: 0 0 2px rgba(103, 110, 149, 0.3);
                        }
                        .monaco-editor .translation-spanish-inline {
                            color: #c3e88d !important;
                            font-weight: 500 !important;
                            text-shadow: 0 0 2px rgba(195, 232, 141, 0.3);
                        }
                        .monaco-editor .translation-separator-inline {
                            color: #676e95 !important;
                            font-weight: 600 !important;
                            opacity: 0.7;
                        }
                        .monaco-editor .translation-english-inline {
                            color: #82aaff !important;
                            font-weight: 500 !important;
                            text-shadow: 0 0 2px rgba(130, 170, 255, 0.3);
                        }
                    `;
        document.head.appendChild(style);
    }
}

export function beforeMountForIntl(monaco) {
    monaco.editor.defineTheme('palenight', palenightTheme);

    // Definir tema personalizado con colores para traducciones
    monaco.editor.defineTheme('palenight-with-translations', {
        base: 'vs-dark',
        inherit: true,
        rules: [
            { token: '', foreground: 'a6accd', background: '292d3e' },
            { token: 'comment', foreground: '676e95' },
            { token: 'keyword', foreground: 'c792ea' },
            { token: 'number', foreground: 'f78c6c' },
            { token: 'string', foreground: 'c3e88d' },
            { token: 'variable', foreground: 'f07178' },
            { token: 'type', foreground: '82aaff' },
            { token: 'function', foreground: '82aaff' },
        ],
        colors: {
            'editor.background': '#292d3e',
            'editor.foreground': '#a6accd',
            // Colores personalizados para las decoraciones
            'editorOverviewRuler.border': '#292d3e',
        },
    });
}

export const palenightTheme = {
    base: 'vs-dark',
    inherit: true,
    rules: [
        { token: '', foreground: 'a6accd', background: '292d3e' },
        { token: 'comment', foreground: '676e95' },
        { token: 'keyword', foreground: 'c792ea' },
        { token: 'number', foreground: 'f78c6c' },
        { token: 'string', foreground: 'c3e88d' },
        { token: 'variable', foreground: 'f07178' },
        { token: 'type', foreground: '82aaff' },
        { token: 'function', foreground: '82aaff' },
    ],
    colors: {
        'editor.background': '#292d3e',
        'editor.foreground': '#a6accd',
    },
};
