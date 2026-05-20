const PythonModule = {
    name: 'Python',
    
    detect(code) {
        return code.includes('def ') || code.includes('import ') || code.includes('print(') || code.includes('input(');
    },
    
    analyze(code) {
        const inputs = [], processes = [], outputs = [];
        const lines = code.split('\n');
        const lineMap = {};
        
        lines.forEach((line, idx) => {
            const lineNum = idx + 1;
            const trimmed = line.trim();
            
            if (trimmed === '' || trimmed.startsWith('#')) return;
            
            // INPUT: function parameters
            if (line.includes('def ') && line.includes('(')) {
                const match = line.match(/def\s+\w+\s*\(([^)]*)\)/);
                if (match && match[1] && match[1].trim() !== '') {
                    const params = match[1].split(',').map(p => p.trim().split('=')[0].trim());
                    params.forEach(param => {
                        if (param) {
                            inputs.push({ text: `parameter: ${param}`, line: lineNum });
                        }
                    });
                }
                lineMap[lineNum] = 'input';
            }
            // INPUT: input() function
            else if (line.includes('input(')) {
                inputs.push({ text: trimmed, line: lineNum });
                lineMap[lineNum] = 'input';
            }
            // OUTPUT: return statement
            else if (line.includes('return')) {
                outputs.push({ text: trimmed, line: lineNum });
                lineMap[lineNum] = 'output';
            }
            // OUTPUT: print function
            else if (line.includes('print(')) {
                outputs.push({ text: trimmed, line: lineNum });
                lineMap[lineNum] = 'output';
            }
            // PROCESS: assignments
            else if (line.includes('=') && !line.includes('==') && !line.includes('!=')) {
                processes.push({ text: trimmed, line: lineNum });
                lineMap[lineNum] = 'process';
            }
            // PROCESS: control flow
            else if (line.includes('if ') || line.includes('for ') || line.includes('while ') || line.includes('elif ') || line.includes('else:')) {
                processes.push({ text: trimmed, line: lineNum });
                lineMap[lineNum] = 'process';
            }
            // PROCESS: math operations
            else if (line.includes('+') || line.includes('-') || line.includes('*') || line.includes('/')) {
                if (!lineMap[lineNum]) {
                    processes.push({ text: trimmed, line: lineNum });
                    lineMap[lineNum] = 'process';
                }
            }
        });
        
        return { inputs, processes, outputs, lineMap };
    }
};

EQLCore.register(PythonModule);
