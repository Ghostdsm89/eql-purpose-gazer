const JSModule = {
    name: 'JavaScript',
    
detect(code) {
    // Reject Lua code first
    if (code.includes('love.') || code.includes('function love.') || code.includes('..')) {
        return false;
    }
    // Then detect JavaScript
    return code.includes('function') || code.includes('=>') || code.includes('console') || code.includes('addEventListener');
},    
    analyze(code) {
        const inputs = [], processes = [], outputs = [];
        const lines = code.split('\n');
        const lineMap = {};
        
        lines.forEach((line, idx) => {
            const lineNum = idx + 1;
            
            if (line.includes('addEventListener') || line.includes('onclick') || line.includes('onkey')) {
                inputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'input';
            }
            else if (line.includes('return')) {
                outputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'output';
            }
            else if (line.includes('console.log')) {
                outputs.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'output';
            }
            else if (line.includes('=') && !line.includes('==') && !line.includes('===')) {
                processes.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'process';
            }
            else if (line.includes('if') || line.includes('for') || line.includes('while')) {
                processes.push({ text: line.trim(), line: lineNum });
                lineMap[lineNum] = 'process';
            }
        });
        
        return { inputs, processes, outputs, lineMap };
    }
};

EQLCore.register(JSModule);
